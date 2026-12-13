import { sendHostingerMail } from "@/lib/hostingerMail";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const MAX_BODY_BYTES = 50 * 1024;
const ALLOWED_RESOURCES = new Set(["abaya_measurement_spec_template"]);
const rateStore = globalThis.__zameettResourceUpdateRateStore || new Map();
globalThis.__zameettResourceUpdateRateStore = rateStore;

function clean(value, max = 300) {
  return String(value || "").trim().slice(0, max);
}

function escapeHtml(value) {
  return clean(value).replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;").replaceAll('"', "&quot;").replaceAll("'", "&#039;");
}

function validEmail(value) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

function isAllowedOrigin(request) {
  if (process.env.NODE_ENV !== "production") return true;
  const origin = request.headers.get("origin");
  return origin === "https://zameett.com" || origin === "https://www.zameett.com";
}

function isRateLimited(request) {
  const now = Date.now();
  const key = (request.headers.get("x-forwarded-for") || request.headers.get("x-real-ip") || "unknown").split(",")[0].trim();
  const previous = (rateStore.get(key) || []).filter((timestamp) => now - timestamp < 10 * 60 * 1000);
  if (previous.length >= 3) return true;
  rateStore.set(key, [...previous, now]);
  return false;
}

export async function POST(request) {
  if (!isAllowedOrigin(request)) return Response.json({ error: "Invalid request origin." }, { status: 403 });
  if (isRateLimited(request)) return Response.json({ error: "Too many requests. Please try again later." }, { status: 429 });
  if (Number(request.headers.get("content-length") || 0) > MAX_BODY_BYTES) return Response.json({ error: "Request is too large." }, { status: 413 });

  let formData;
  try {
    formData = await request.formData();
  } catch {
    return Response.json({ error: "The submitted form could not be read." }, { status: 400 });
  }

  if (clean(formData.get("Website"))) return Response.json({ success: true, accepted: false });
  const email = clean(formData.get("Email"), 160);
  const resource = clean(formData.get("Resource"), 120);
  const consent = clean(formData.get("Privacy Consent"), 40);
  if (!validEmail(email) || consent !== "Accepted" || !ALLOWED_RESOURCES.has(resource)) return Response.json({ error: "Enter a valid email and accept the update consent." }, { status: 400 });

  try {
    await sendHostingerMail({
      to: ["hello@zameett.com"],
      displayName: "Zameett Website",
      subject: `Resource update opt-in: ${resource || "website resource"}`,
      text: [`Resource update request`, `Email: ${email}`, `Resource: ${resource}`, `Consent: ${consent}`, `Recorded: ${new Date().toISOString()}`].join("\n"),
      html: `<div style="font-family:Arial,sans-serif;background:#f6f0eb;padding:24px"><div style="max-width:680px;margin:auto;background:#fffaf6;padding:28px;border:1px solid #decbbd"><h1 style="color:#4b0823">Resource update request</h1><p><strong>Email:</strong> ${escapeHtml(email)}</p><p><strong>Resource:</strong> ${escapeHtml(resource)}</p><p><strong>Consent:</strong> Accepted</p><p><strong>Recorded:</strong> ${escapeHtml(new Date().toISOString())}</p></div></div>`,
    });
  } catch (error) {
    console.error("Resource update email failed:", error);
    return Response.json({ error: "Update signup is temporarily unavailable. Please email hello@zameett.com." }, { status: 502 });
  }

  return Response.json({ success: true, accepted: true }, { headers: { "Cache-Control": "private, no-store, max-age=0" } });
}
