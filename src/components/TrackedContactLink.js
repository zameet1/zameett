"use client";

import { trackAnalyticsEvent } from "@/lib/analytics";

const CONTACT_CLICK_EVENTS = {
  email: "email_lead_click",
  whatsapp: "whatsapp_lead_click",
};
const STANDARD_CONTACT_CLICK_EVENTS = {
  email: "email_click",
  whatsapp: "whatsapp_click",
};

export default function TrackedContactLink({
  channel,
  eventLocation,
  onClick,
  ...linkProps
}) {
  function handleClick(event) {
    const eventName = CONTACT_CLICK_EVENTS[channel];
    const standardEventName = STANDARD_CONTACT_CLICK_EVENTS[channel];
    const parameters = {
      contact_channel: channel,
      link_location: eventLocation || "unspecified",
      page_path: window.location.pathname,
    };
    if (eventName) {
      trackAnalyticsEvent(eventName, parameters);
    }
    if (standardEventName) trackAnalyticsEvent(standardEventName, parameters);
    onClick?.(event);
  }

  return <a {...linkProps} onClick={handleClick} />;
}
