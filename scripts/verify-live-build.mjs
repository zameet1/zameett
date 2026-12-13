import { execFileSync } from "node:child_process";

function argument(name) {
  const index = process.argv.indexOf(`--${name}`);
  return index >= 0 ? process.argv[index + 1] : "";
}

function localGitBuildId() {
  try {
    return execFileSync("git", ["rev-parse", "--short=12", "HEAD"], { encoding: "utf8" }).trim();
  } catch {
    return "";
  }
}

const baseUrl = new URL(argument("url") || process.env.LIVE_SITE_URL || "https://zameett.com/");
const expected = argument("expected") || process.env.EXPECTED_BUILD_ID || localGitBuildId();
if (!expected) throw new Error("Provide --expected <build-id> or EXPECTED_BUILD_ID.");

function readBuildId(html) {
  return html.match(/\bdata-zameett-build-id="([^"]+)"/)?.[1] || "";
}

async function inspect(url, label) {
  const response = await fetch(url, {
    redirect: "follow",
    headers: {
      Accept: "text/html",
      "Cache-Control": "no-cache",
      Pragma: "no-cache",
      "User-Agent": "Zameett-Deployment-Smoke/1.0",
    },
  });
  const html = await response.text();
  const buildId = readBuildId(html);
  return {
    label,
    requestedUrl: url.toString(),
    finalUrl: response.url,
    status: response.status,
    cache: response.headers.get("x-cache") || response.headers.get("cf-cache-status") || response.headers.get("x-nextjs-cache") || "",
    buildId,
    passed: response.ok && buildId === expected,
  };
}

const uncachedUrl = new URL(baseUrl);
uncachedUrl.searchParams.set("build-check", expected);
const results = await Promise.all([
  inspect(baseUrl, "canonical homepage"),
  inspect(uncachedUrl, "cache-busted homepage"),
]);

console.log(JSON.stringify({ expectedBuildId: expected, results }, null, 2));

const failures = results.filter((result) => !result.passed);
if (failures.length) {
  throw new Error(
    `Live build verification failed for ${failures.map((result) => `${result.label} (${result.buildId || "missing marker"})`).join(", ")}.`,
  );
}
