"use client";

import { trackAnalyticsEvent, trackWhopEvent } from "@/lib/analytics";

function createEventId() {
  if (typeof window.crypto?.randomUUID === "function") {
    return `download_${window.crypto.randomUUID()}`;
  }

  return `download_${Date.now()}_${Math.random().toString(36).slice(2, 10)}`;
}

export default function TrackedDownloadLink({
  children,
  className,
  fileName,
  href,
  linkLocation,
  resourceName,
}) {
  function trackDownload() {
    const derivedFileName = fileName || href.split("?")[0].split("/").filter(Boolean).at(-1) || "resource";
    const parameters = {
      resource: resourceName,
      resource_name: resourceName,
      file_name: derivedFileName,
      link_location: linkLocation,
      link_url: href,
      page_path: window.location.pathname,
    };
    trackAnalyticsEvent("resource_download", parameters);
    trackAnalyticsEvent("file_download", parameters);
    trackWhopEvent("resource_download", { event_id: createEventId() });
  }

  return (
    <a className={className} href={href} download onClick={trackDownload}>
      {children}
    </a>
  );
}
