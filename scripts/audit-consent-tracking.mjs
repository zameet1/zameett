import { access, mkdtemp, readFile, rm } from "node:fs/promises";
import { spawn } from "node:child_process";
import { tmpdir } from "node:os";
import path from "node:path";

const targetUrl = process.env.CONSENT_AUDIT_URL || "http://127.0.0.1:3000/";
const assertBasicMode = process.argv.includes("--assert-basic");
const seedLegacyIdentifiers = process.argv.includes("--seed-legacy");
const scenarioFlagIndex = process.argv.indexOf("--scenario");
const inlineScenario = process.argv.find((argument) => argument.startsWith("--scenario="));
const scenario = inlineScenario?.slice("--scenario=".length)
  || (scenarioFlagIndex >= 0 ? process.argv[scenarioFlagIndex + 1] : "reject");
const scenarioConsent = {
  reject: { analytics: false, advertising: false },
  "analytics-only": { analytics: true, advertising: false },
  "advertising-only": { analytics: false, advertising: true },
  withdraw: { analytics: false, advertising: false },
};
const metricoolHost = "tracker.metricool.com";
const trackingHosts = [
  metricoolHost,
  "google-analytics.com",
  "googlesyndication.com",
  "googletagmanager.com",
  "googleadservices.com",
  "bzrcdn.openai.com",
  "whop.tw",
  "whop.com",
];
const mixedGoogleHosts = [
  "google-analytics.com",
  "googlesyndication.com",
  "googletagmanager.com",
  "googleadservices.com",
];

const delay = (milliseconds) => new Promise((resolve) => setTimeout(resolve, milliseconds));

async function findChrome() {
  const candidates = [
    process.env.CHROME_PATH,
    "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
    "/usr/bin/google-chrome",
    "/usr/bin/chromium",
    "/usr/bin/chromium-browser",
  ].filter(Boolean);
  for (const candidate of candidates) {
    try {
      await access(candidate);
      return candidate;
    } catch {
      // Try the next platform-specific path.
    }
  }
  throw new Error("Google Chrome or Chromium was not found. Set CHROME_PATH to its executable.");
}

async function readDevToolsPort(profileDirectory) {
  const portFile = path.join(profileDirectory, "DevToolsActivePort");
  for (let attempt = 0; attempt < 100; attempt += 1) {
    try {
      const [port, browserPath] = (await readFile(portFile, "utf8")).trim().split("\n");
      if (port && browserPath) return `ws://127.0.0.1:${port}${browserPath}`;
    } catch {
      // Chrome creates the file after its remote-debugging endpoint is ready.
    }
    await delay(100);
  }
  throw new Error("Chrome did not expose a DevTools endpoint within 10 seconds.");
}

class CdpConnection {
  constructor(url) {
    this.socket = new WebSocket(url);
    this.sequence = 0;
    this.pending = new Map();
    this.listeners = new Map();
  }

  async open() {
    await new Promise((resolve, reject) => {
      this.socket.addEventListener("open", resolve, { once: true });
      this.socket.addEventListener("error", reject, { once: true });
    });
    this.socket.addEventListener("message", (event) => {
      const message = JSON.parse(event.data);
      if (message.id) {
        const pending = this.pending.get(message.id);
        if (!pending) return;
        this.pending.delete(message.id);
        if (message.error) pending.reject(new Error(`${message.error.message} (${message.error.code})`));
        else pending.resolve(message.result || {});
        return;
      }
      for (const listener of this.listeners.get(message.method) || []) listener(message);
    });
  }

  send(method, params = {}, sessionId) {
    const id = ++this.sequence;
    const payload = { id, method, params, ...(sessionId ? { sessionId } : {}) };
    return new Promise((resolve, reject) => {
      this.pending.set(id, { resolve, reject });
      this.socket.send(JSON.stringify(payload));
    });
  }

  on(method, listener) {
    const listeners = this.listeners.get(method) || [];
    listeners.push(listener);
    this.listeners.set(method, listeners);
  }

  close() {
    this.socket.close();
  }
}

async function evaluate(connection, sessionId, expression) {
  const result = await connection.send("Runtime.evaluate", {
    expression,
    awaitPromise: true,
    returnByValue: true,
  }, sessionId);
  if (result.exceptionDetails) throw new Error(result.exceptionDetails.text || "Browser evaluation failed.");
  return result.result?.value;
}

async function waitForPageLoad(connection, sessionId, url) {
  let loaded = false;
  connection.on("Page.loadEventFired", (message) => {
    if (message.sessionId === sessionId) loaded = true;
  });
  await connection.send("Page.navigate", { url }, sessionId);
  for (let attempt = 0; attempt < 150 && !loaded; attempt += 1) await delay(100);
  if (!loaded) throw new Error(`Page did not finish loading: ${url}`);
}

function matchesHost(value, hosts) {
  try {
    const hostname = new URL(value).hostname;
    return hosts.some((host) => hostname === host || hostname.endsWith(`.${host}`));
  } catch {
    return false;
  }
}

function matchesTrackingHost(value) {
  return matchesHost(value, trackingHosts);
}

function isAnalyticsIdentifier(key) {
  return (
    key === "zameett_first_touch"
    || /^_ga(?:_|$)/i.test(key)
    || /^_gid$/i.test(key)
    || /^_gat(?:_|$)/i.test(key)
  );
}

function isAdvertisingIdentifier(key) {
  const lowerKey = key.toLowerCase();
  return (
    key === "zameett_latest_paid_touch"
    || /^_gcl(?:_|$)/i.test(key)
    || /^_wuid(?:_|$)/i.test(key)
    || /^_wsc(?:_|$)/i.test(key)
    || /^_wfp$/i.test(key)
    || lowerKey.startsWith("whop")
    || lowerKey.startsWith("oaiq")
    || lowerKey.startsWith("openai")
    || lowerKey.includes("pixel")
  );
}

async function waitForButton(connection, sessionId, label) {
  const serializedLabel = JSON.stringify(label);
  for (let attempt = 0; attempt < 100; attempt += 1) {
    try {
      const ready = await evaluate(
        connection,
        sessionId,
        `Boolean([...document.querySelectorAll('button')].find((button) => button.textContent.trim() === ${serializedLabel}))`,
      );
      if (ready) return;
    } catch {
      // A hard reload briefly destroys the previous execution context.
    }
    await delay(100);
  }
  throw new Error(`The ${label} button did not appear.`);
}

async function clickButton(connection, sessionId, label) {
  const serializedLabel = JSON.stringify(label);
  await waitForButton(connection, sessionId, label);
  const clicked = await evaluate(connection, sessionId, `(() => {
    const button = [...document.querySelectorAll('button')].find((item) => item.textContent.trim() === ${serializedLabel});
    if (!button) return false;
    button.click();
    return true;
  })()`);
  if (!clicked) throw new Error(`The ${label} button could not be clicked.`);
}

async function setManagedPreferences(connection, sessionId, preferences) {
  const applied = await evaluate(connection, sessionId, `(() => {
    const requested = ${JSON.stringify(preferences)};
    const setPreference = (name, checked) => {
      const label = [...document.querySelectorAll('.cookie-preferences label')]
        .find((item) => item.querySelector('strong')?.textContent.trim() === name);
      const input = label?.querySelector('input[type="checkbox"]');
      if (!input) return null;
      if (input.checked !== checked) input.click();
      return input.checked;
    };
    return {
      analytics: setPreference('Analytics', requested.analytics),
      advertising: setPreference('Advertising', requested.advertising),
    };
  })()`);
  await delay(100);
  if (applied?.analytics !== preferences.analytics || applied?.advertising !== preferences.advertising) {
    throw new Error(`Cookie preferences could not be set for scenario ${scenario}.`);
  }
}

async function clickButtonAndWaitForReload(connection, sessionId, label) {
  let reloaded = false;
  connection.on("Page.loadEventFired", (message) => {
    if (message.sessionId === sessionId) reloaded = true;
  });
  await clickButton(connection, sessionId, label);
  for (let attempt = 0; attempt < 150 && !reloaded; attempt += 1) await delay(100);
  if (!reloaded) throw new Error(`${label} did not trigger the required hard reload.`);
  return true;
}

async function runAudit() {
  const expectedConsent = scenarioConsent[scenario];
  if (!expectedConsent) {
    throw new Error(`Unknown consent scenario: ${scenario}. Use reject, analytics-only, advertising-only, or withdraw.`);
  }

  const chromePath = await findChrome();
  const profileDirectory = await mkdtemp(path.join(tmpdir(), "zameett-consent-audit-"));
  const chrome = spawn(chromePath, [
    "--headless=new",
    "--no-first-run",
    "--no-default-browser-check",
    "--disable-background-networking",
    "--disable-component-update",
    "--disable-default-apps",
    "--disable-sync",
    "--metrics-recording-only",
    "--remote-debugging-port=0",
    `--user-data-dir=${profileDirectory}`,
    "about:blank",
  ], { stdio: "ignore" });

  let connection;
  try {
    const websocketUrl = await readDevToolsPort(profileDirectory);
    connection = new CdpConnection(websocketUrl);
    await connection.open();

    const { targetId } = await connection.send("Target.createTarget", { url: "about:blank" });
    const { sessionId } = await connection.send("Target.attachToTarget", { targetId, flatten: true });
    const requests = [];
    const browserErrors = [];
    connection.on("Network.requestWillBeSent", (message) => {
      if (message.sessionId === sessionId) requests.push(message.params.request.url);
    });
    connection.on("Runtime.exceptionThrown", (message) => {
      if (message.sessionId === sessionId) browserErrors.push(message.params.exceptionDetails.text || "Runtime exception");
    });

    await Promise.all([
      connection.send("Network.enable", {}, sessionId),
      connection.send("Page.enable", {}, sessionId),
      connection.send("Runtime.enable", {}, sessionId),
      connection.send("ServiceWorker.enable", {}, sessionId),
    ]);
    await waitForPageLoad(connection, sessionId, targetUrl);
    await waitForButton(connection, sessionId, "Reject non-essential");

    if (seedLegacyIdentifiers) {
      await evaluate(connection, sessionId, `(() => {
        for (const key of ['_wuid', '_wuid_link', '_wuid_link_domain', '_wsc', '_wsc_probed_at', '_wfp', '_ga', '_ga_test', '_gid', '_gat', '_gat_test', '_gcl_test', 'oaiq_consent', 'whop_pixel_id', 'zameett_first_touch', 'zameett_latest_paid_touch']) {
          localStorage.setItem(key, 'legacy-test-value');
          document.cookie = key + '=legacy-test-value; Path=/; SameSite=Lax';
        }
        return true;
      })()`);
    }

    let preChoiceTrackingRequests = [];
    let acceptedTrackingRequests = [];
    let reloadObserved = false;

    if (scenario === "reject") {
      preChoiceTrackingRequests = [...new Set(requests.filter(matchesTrackingHost))];
      requests.length = 0;
      await clickButton(connection, sessionId, "Reject non-essential");
      await delay(1800);
    } else if (scenario === "analytics-only" || scenario === "advertising-only") {
      await clickButton(connection, sessionId, "Manage preferences");
      await waitForButton(connection, sessionId, "Save preferences");
      await setManagedPreferences(connection, sessionId, expectedConsent);
      preChoiceTrackingRequests = [...new Set(requests.filter(matchesTrackingHost))];
      requests.length = 0;
      await clickButton(connection, sessionId, "Save preferences");
      await delay(1800);
    } else {
      preChoiceTrackingRequests = [...new Set(requests.filter(matchesTrackingHost))];
      requests.length = 0;
      await clickButton(connection, sessionId, "Accept all");
      await delay(1800);
      await clickButton(connection, sessionId, "Cookie settings");
      await waitForButton(connection, sessionId, "Save preferences");
      await setManagedPreferences(connection, sessionId, expectedConsent);
      acceptedTrackingRequests = [...new Set(requests.filter(matchesTrackingHost))];
      requests.length = 0;
      reloadObserved = await clickButtonAndWaitForReload(connection, sessionId, "Save preferences");
      await waitForButton(connection, sessionId, "Cookie settings");
      await delay(1800);
    }

    const serviceWorkers = await evaluate(connection, sessionId, `navigator.serviceWorker.getRegistrations().then((registrations) => registrations.map((registration) => ({ scope: registration.scope, active: registration.active?.scriptURL || null })))`);
    const storage = await evaluate(connection, sessionId, `({
      local: Object.fromEntries(Object.keys(localStorage).map((key) => [key, localStorage.getItem(key)])),
      session: Object.fromEntries(Object.keys(sessionStorage).map((key) => [key, sessionStorage.getItem(key)])),
      documentCookies: document.cookie,
      consent: JSON.parse(localStorage.getItem('zameett_cookie_consent_v1') || 'null'),
    })`);
    const { cookies = [] } = await connection.send("Network.getAllCookies", {}, sessionId);

    const trackingRequests = [...new Set(requests.filter(matchesTrackingHost))];
    const mixedGoogleRequests = trackingRequests.filter((request) => matchesHost(request, mixedGoogleHosts));
    const trackingStorageKeys = [
      ...Object.keys(storage.local || {}),
      ...Object.keys(storage.session || {}),
      ...cookies.map((cookie) => cookie.name),
    ].filter((key, index, keys) => key !== "zameett_cookie_consent_v1" && keys.indexOf(key) === index);
    const deniedCategoryStorageKeys = trackingStorageKeys.filter((key) => (
      (!expectedConsent.analytics && isAnalyticsIdentifier(key))
      || (!expectedConsent.advertising && isAdvertisingIdentifier(key))
    ));
    const report = {
      url: targetUrl,
      scenario,
      expectedConsent,
      consent: storage.consent,
      preChoiceTrackingRequests,
      trackingRequests,
      mixedGoogleRequests,
      acceptedTrackingRequests,
      deniedCategoryStorageKeys,
      nonEssentialStorageKeys: deniedCategoryStorageKeys,
      reloadObserved,
      serviceWorkers,
      browserErrors,
    };

    console.log(JSON.stringify(report, null, 2));

    if (assertBasicMode) {
      if (preChoiceTrackingRequests.length) {
        throw new Error(`Basic consent audit saw tracker hosts before a choice: ${preChoiceTrackingRequests.join(", ")}`);
      }
      if ((scenario === "reject" || scenario === "withdraw") && trackingRequests.length) {
        throw new Error(`${scenario} saw tracker hosts after denial: ${trackingRequests.join(", ")}`);
      }
      if ((scenario === "analytics-only" || scenario === "advertising-only") && mixedGoogleRequests.length) {
        throw new Error(`${scenario} loaded the mixed Google/GTM container: ${mixedGoogleRequests.join(", ")}`);
      }
      const metricoolRequests = requests.filter((request) => matchesHost(request, [metricoolHost]));
      if (!expectedConsent.analytics && metricoolRequests.length) {
        throw new Error(`${scenario} sent a Metricool request without analytics consent.`);
      }
      if (metricoolRequests.length > 1) throw new Error("Duplicate Metricool page views.");
      for (const request of metricoolRequests) {
        const page = new URL(new URL(request).searchParams.get("u"));
        const target = new URL(targetUrl);
        if (page.href !== target.origin + target.pathname) {
          throw new Error("Metricool must receive only the public page origin and path.");
        }
      }
      if (deniedCategoryStorageKeys.length) {
        throw new Error(`${scenario} retained denied-category tracking identifiers: ${deniedCategoryStorageKeys.join(", ")}`);
      }
      if (
        storage.consent?.analytics !== expectedConsent.analytics
        || storage.consent?.advertising !== expectedConsent.advertising
      ) {
        throw new Error(`${scenario} did not persist the expected analytics and advertising consent.`);
      }
    }
  } finally {
    connection?.close();
    chrome.kill("SIGTERM");
    await delay(200);
    await rm(profileDirectory, { recursive: true, force: true });
  }
}

try {
  await runAudit();
} catch (error) {
  console.error(error instanceof Error ? error.message : error);
  process.exitCode = 1;
}
