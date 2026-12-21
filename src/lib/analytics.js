import { readBrowserConsent } from "@/lib/attribution";

const ALLOWED_PARAMETER_TYPES = new Set(["string", "number", "boolean"]);

// A blocked or broken vendor script must never interrupt a brief or prompt a second send.
function deliverEvent(send) {
  try {
    send();
  } catch {
    // Tracking is optional. Never log payloads or retry a conversion.
  }
}

export function trackAnalyticsEvent(eventName, parameters = {}) {
  if (typeof window === "undefined" || !eventName || !readBrowserConsent().analytics) return;

  const safeParameters = Object.fromEntries(
    Object.entries(parameters).filter(([, value]) => ALLOWED_PARAMETER_TYPES.has(typeof value)),
  );

  if (typeof window.gtag === "function") {
    deliverEvent(() => window.gtag("event", eventName, safeParameters));
    return;
  }

  if (Array.isArray(window.dataLayer)) {
    deliverEvent(() => window.dataLayer.push({ event: eventName, ...safeParameters }));
  }
}

export function trackOpenAIAdsCustomEvent(customEventName) {
  if (
    typeof window === "undefined" ||
    typeof window.oaiq !== "function" ||
    !readBrowserConsent().advertising ||
    !/^[a-z0-9](?:[a-z0-9_-]{0,62}[a-z0-9])?$/.test(customEventName)
  ) return;

  deliverEvent(() => window.oaiq(
    "measure",
    "custom",
    { type: "custom" },
    { custom_event_name: customEventName },
  ));
}

export function trackWhopEvent(eventName, parameters = {}) {
  if (
    typeof window === "undefined" ||
    typeof window.whop?.track !== "function" ||
    !readBrowserConsent().advertising ||
    !/^[a-z0-9](?:[a-z0-9_-]{0,248}[a-z0-9])?$/.test(eventName)
  ) return;

  const safeParameters = Object.fromEntries(
    Object.entries(parameters).filter(([, value]) => ALLOWED_PARAMETER_TYPES.has(typeof value)),
  );

  if (Object.keys(safeParameters).length) {
    deliverEvent(() => window.whop.track(eventName, safeParameters));
    return;
  }

  deliverEvent(() => window.whop.track(eventName));
}
