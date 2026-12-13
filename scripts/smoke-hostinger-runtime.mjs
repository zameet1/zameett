import vm from "node:vm";

const baseUrl = (process.env.SMOKE_BASE_URL || "http://127.0.0.1:3000").replace(/\/$/, "");
const acceptedJavascriptMime = /^(?:text|application)\/javascript(?:;|$)/i;

async function checkServiceWorker() {
  const url = `${baseUrl}/sw.js`;
  const response = await fetch(url, {
    cache: "no-store",
    headers: { "Cache-Control": "no-cache" },
    redirect: "manual",
  });
  if (!response.ok) throw new Error(`${url} returned ${response.status}.`);

  const contentType = response.headers.get("content-type") || "";
  if (!acceptedJavascriptMime.test(contentType)) {
    throw new Error(`${url} returned unsupported Content-Type: ${contentType || "(missing)"}.`);
  }

  const source = await response.text();
  try {
    new vm.Script(source, { filename: "sw.js" });
  } catch (error) {
    throw new Error(`sw.js is not valid JavaScript: ${error instanceof Error ? error.message : String(error)}`);
  }

  return { url, contentType, bytes: Buffer.byteLength(source) };
}

async function checkGeneratedSocialImage() {
  const url = `${baseUrl}/blog/tech-pack-cost/opengraph-image`;
  const response = await fetch(url, { cache: "no-store", headers: { "Cache-Control": "no-cache" } });
  if (!response.ok) throw new Error(`${url} returned ${response.status}.`);

  const contentType = response.headers.get("content-type") || "";
  if (!/^image\/png(?:;|$)/i.test(contentType)) {
    throw new Error(`${url} returned unsupported Content-Type: ${contentType || "(missing)"}.`);
  }

  const image = await response.arrayBuffer();
  if (image.byteLength < 1_000) throw new Error(`${url} returned an unexpectedly small image (${image.byteLength} bytes).`);
  return { url, contentType, bytes: image.byteLength };
}

try {
  const serviceWorker = await checkServiceWorker();
  const generatedSocialImage = await checkGeneratedSocialImage();
  console.log(JSON.stringify({ ok: true, serviceWorker, generatedSocialImage }, null, 2));
} catch (error) {
  console.error(error instanceof Error ? error.message : error);
  process.exitCode = 1;
}
