const SITE_ORIGIN = "https://zameett.com";
const ENDPOINT = "https://api.indexnow.org/indexnow";
const KEY_LOCATION = SITE_ORIGIN + "/indexnow-key.txt";
const KEY_PATTERN = /^[A-Za-z0-9-]{8,128}$/;

const key = process.env.INDEXNOW_KEY?.trim() || "";
if (!KEY_PATTERN.test(key)) {
  throw new Error("Set INDEXNOW_KEY to an 8-128 character IndexNow key before submitting URLs.");
}

const requestedUrls = process.argv.slice(2);
if (!requestedUrls.length) {
  throw new Error("Pass one or more changed canonical paths or zameett.com URLs.");
}

const urlList = [...new Set(requestedUrls.map((value) => {
  const url = new URL(value, SITE_ORIGIN);
  if (url.origin !== SITE_ORIGIN) throw new Error(`Refusing non-Zameett URL: ${value}`);
  if (url.hash || url.search) throw new Error(`Submit canonical URLs without query strings or fragments: ${value}`);
  return url.toString();
}))];

if (urlList.length > 10_000) throw new Error("IndexNow accepts at most 10,000 URLs per request.");

const response = await fetch(ENDPOINT, {
  method: "POST",
  headers: { "Content-Type": "application/json; charset=utf-8" },
  body: JSON.stringify({
    host: "zameett.com",
    key,
    keyLocation: KEY_LOCATION,
    urlList,
  }),
});

console.log(JSON.stringify({ status: response.status, submitted: urlList }, null, 2));
if (![200, 202].includes(response.status)) process.exitCode = 1;
