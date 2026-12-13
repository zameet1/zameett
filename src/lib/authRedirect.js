const DEFAULT_DESTINATION = "/account";
const CANONICAL_ORIGIN = "https://zameett.com";
const CONTROL_CHARACTER_PATTERN = /[\u0000-\u001F\u007F]/;
const ALLOWED_DESTINATIONS = new Set(["/account", "/admin"]);
const CHECKOUT_DESTINATION_PATTERN = /^\/shop\/[a-z0-9]+(?:-[a-z0-9]+)*\/checkout$/;

export function safeAuthDestination(value) {
  if (
    typeof value !== "string" ||
    value.length > 512 ||
    !value.startsWith("/") ||
    value.startsWith("//") ||
    value.includes("\\") ||
    CONTROL_CHARACTER_PATTERN.test(value)
  ) {
    return DEFAULT_DESTINATION;
  }

  try {
    const url = new URL(value, CANONICAL_ORIGIN);
    const isAllowedPath =
      ALLOWED_DESTINATIONS.has(url.pathname) ||
      CHECKOUT_DESTINATION_PATTERN.test(url.pathname);
    if (
      url.origin !== CANONICAL_ORIGIN ||
      value !== url.pathname ||
      !isAllowedPath
    ) {
      return DEFAULT_DESTINATION;
    }
    return url.pathname;
  } catch {
    return DEFAULT_DESTINATION;
  }
}
