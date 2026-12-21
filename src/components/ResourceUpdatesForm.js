"use client";

import { useState } from "react";
import Link from "next/link";
import { trackAnalyticsEvent } from "@/lib/analytics";
import { submitEnquiry } from "@/lib/submitEnquiry";

export default function ResourceUpdatesForm({ resource = "abaya_measurement_spec_template" }) {
  const [status, setStatus] = useState("idle");
  const [message, setMessage] = useState("");

  async function submit(event) {
    event.preventDefault();
    const form = event.currentTarget;
    setStatus("submitting");
    setMessage("");
    let accepted;
    try {
      const formData = new FormData(form);
      formData.set("Resource", resource);
      accepted = await submitEnquiry("/api/resource-updates", formData);
    } catch (error) {
      setStatus("error");
      setMessage(error.message || "Please email hello@zameett.com to request updates.");
      return;
    }
    form.reset();
    setStatus("success");
    setMessage("Thank you. Your resource-update request has been recorded.");
    if (accepted) trackAnalyticsEvent("sign_up", { method: "resource_updates", resource });
  }

  return (
    <form className="resource-updates-form" onSubmit={submit}>
      <label htmlFor="resource-update-email">Email address</label>
      <div>
        <input id="resource-update-email" name="Email" type="email" autoComplete="email" maxLength="160" required placeholder="you@brand.com" />
        <button type="submit" disabled={status === "submitting"}>{status === "submitting" ? "Saving..." : "Send me updates"}</button>
      </div>
      <input className="hp-field" name="Website" type="text" tabIndex={-1} autoComplete="off" aria-hidden="true" />
      <label className="resource-updates-consent"><input name="Privacy Consent" type="checkbox" value="Accepted" required /><span>I consent to Zameett using this email for occasional resource updates. I can unsubscribe at any time. See the <Link href="/privacy">Privacy Policy</Link>.</span></label>
      {message && <p role={status === "error" ? "alert" : "status"}>{message}</p>}
    </form>
  );
}
