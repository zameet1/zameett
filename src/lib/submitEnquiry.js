// Both enquiry endpoints acknowledge honeypot submissions without accepting them.
// A proxy error can also arrive with status 200. Keep the draft in that case.
export async function submitEnquiry(endpoint, formData) {
  const unconfirmed = "We couldn’t confirm receipt. Your entries are still here. Please try again.";
  let response;
  try {
    response = await fetch(endpoint, {
      method: "POST",
      body: formData,
      headers: { Accept: "application/json" },
    });
  } catch {
    throw new Error(unconfirmed);
  }
  const result = await response.json().catch(() => null);
  if (!response.ok && typeof result?.error === "string" && result.error) {
    throw new Error(result.error);
  }
  if (!response.ok || result?.success !== true || typeof result.accepted !== "boolean") {
    throw new Error(unconfirmed);
  }
  return result.accepted;
}
