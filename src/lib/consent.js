import { CONSENT_MODE } from "@/lib/siteFlags";

const CONSENT_STORAGE_KEY = "zameett_cookie_consent_v1";
const ANALYTICS_ATTRIBUTION_COOKIE = "zameett_first_touch";
const ADVERTISING_ATTRIBUTION_COOKIE = "zameett_latest_paid_touch";
const EXPLICIT_ADVERTISING_IDENTIFIERS = new Set([
  "_wuid",
  "_wuid_link",
  "_wuid_link_domain",
  "_wsc",
  "_wsc_probed_at",
  "_wfp",
]);

function ensureGoogleQueue() {
  window.dataLayer = window.dataLayer || [];
  window.gtag = window.gtag || function gtag() {
    window.dataLayer.push(arguments);
  };
}

function googleConsentState(preferences) {
  return {
    analytics_storage: preferences.analytics ? "granted" : "denied",
    ad_storage: preferences.advertising ? "granted" : "denied",
    ad_user_data: preferences.advertising ? "granted" : "denied",
    ad_personalization: preferences.advertising ? "granted" : "denied",
    functionality_storage: "granted",
    security_storage: "granted",
  };
}

export function setGoogleConsentDefault(preferences) {
  if (typeof window === "undefined") return;
  ensureGoogleQueue();
  if (window.__zameettGoogleConsentDefaulted) return;
  window.gtag("consent", "default", {
    ...googleConsentState(preferences),
    wait_for_update: 500,
  });
  window.__zameettGoogleConsentDefaulted = true;
}

export function updateGoogleConsent(preferences) {
  if (typeof window === "undefined") return;
  setGoogleConsentDefault({ analytics: false, advertising: false });
  window.gtag("consent", "update", googleConsentState(preferences));
  window.dataLayer.push({
    event: "zameett_consent_update",
    consent_analytics: preferences.analytics,
    consent_advertising: preferences.advertising,
  });
}

export function shouldLoadGoogleTags(preferences) {
  // The current GTM container can contain both analytics and advertising tags.
  // In basic mode it therefore loads only after both categories are granted;
  // this prevents a denied-category tag from emitting a cookieless request.
  // TODO(owner): verify per-tag GTM Additional Consent Checks before supporting
  // analytics-only or advertising-only loading from this mixed container.
  return CONSENT_MODE === "advanced" || (preferences.analytics && preferences.advertising);
}

export function shouldLoadAdvertisingSdk(preferences) {
  return CONSENT_MODE === "advanced" || preferences.advertising;
}

function analyticsIdentifier(name) {
  return (
    name === ANALYTICS_ATTRIBUTION_COOKIE ||
    /^_ga(?:_|$)/i.test(name) ||
    /^_gid$/i.test(name) ||
    /^_gat(?:_|$)/i.test(name)
  );
}

function advertisingIdentifier(name) {
  const lowerName = name.toLowerCase();
  return (
    name === ADVERTISING_ATTRIBUTION_COOKIE ||
    EXPLICIT_ADVERTISING_IDENTIFIERS.has(lowerName) ||
    /^_gcl(?:_|$)/i.test(name) ||
    lowerName.startsWith("whop") ||
    lowerName.startsWith("oaiq") ||
    lowerName.startsWith("openai") ||
    lowerName.includes("pixel")
  );
}

function expireCookie(name) {
  const hostname = window.location.hostname.replace(/^www\./, "");
  const domains = ["", hostname, `.${hostname}`];
  const pathParts = window.location.pathname.split("/").filter(Boolean);
  const paths = ["/", ...pathParts.map((_, index) => `/${pathParts.slice(0, index + 1).join("/")}`)];

  for (const domain of domains) {
    for (const path of paths) {
      const domainAttribute = domain ? `; Domain=${domain}` : "";
      document.cookie = `${name}=; Max-Age=0; Expires=Thu, 01 Jan 1970 00:00:00 GMT; Path=${path}${domainAttribute}; SameSite=Lax; Secure`;
    }
  }
}

function clearStorage(storage, preferences) {
  if (!storage) return;
  let keys = [];
  try {
    keys = Array.from({ length: storage.length }, (_, index) => storage.key(index)).filter(Boolean);
  } catch {
    return;
  }

  for (const key of keys) {
    if (key === CONSENT_STORAGE_KEY) continue;
    if ((!preferences.analytics && analyticsIdentifier(key)) || (!preferences.advertising && advertisingIdentifier(key))) {
      try {
        storage.removeItem(key);
      } catch {
        // Storage can be unavailable in privacy-focused browser modes.
      }
    }
  }
}

export function clearDisallowedTrackingIdentifiers(preferences) {
  if (typeof window === "undefined" || typeof document === "undefined") return;

  const cookieNames = document.cookie
    .split(";")
    .map((entry) => entry.split("=")[0]?.trim())
    .filter(Boolean);

  for (const name of cookieNames) {
    if ((!preferences.analytics && analyticsIdentifier(name)) || (!preferences.advertising && advertisingIdentifier(name))) {
      expireCookie(name);
    }
  }

  clearStorage(window.localStorage, preferences);
  clearStorage(window.sessionStorage, preferences);
}
