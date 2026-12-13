"use client";

import { useEffect, useState } from "react";
import Script from "next/script";
import { readBrowserConsent, setBrowserConsent } from "@/lib/attribution";
import { setGoogleConsentDefault, shouldLoadGoogleTags } from "@/lib/consent";

const DEFAULT_GTM_ID = "GTM-T7NL4P3W";
// GTM is the only Google page-view source mounted by the app. The previous
// direct gtag.js integration was removed to prevent duplicate GA4 page views.
// TODO(owner): confirm GTM-T7NL4P3W contains the intended GA4 configuration tag.

export default function GoogleTagManager() {
  const [consent, setConsent] = useState(null);
  const containerId = process.env.NEXT_PUBLIC_GOOGLE_TAG_MANAGER_ID || DEFAULT_GTM_ID;

  useEffect(() => {
    const savedConsent = setBrowserConsent(readBrowserConsent());
    setGoogleConsentDefault(savedConsent);
    let active = true;
    queueMicrotask(() => {
      if (active) setConsent(savedConsent);
    });

    function handleConsent(event) {
      setConsent(setBrowserConsent(event.detail));
    }

    window.addEventListener("zameett:consent", handleConsent);
    return () => {
      active = false;
      window.removeEventListener("zameett:consent", handleConsent);
    };
  }, []);

  if (!containerId || !consent || !shouldLoadGoogleTags(consent)) return null;

  return (
    <Script
      id="google-tag-manager"
      strategy="afterInteractive"
      dangerouslySetInnerHTML={{
        __html:
          "(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':" +
          "new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0]," +
          "j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=" +
          "'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);" +
          `})(window,document,'script','dataLayer','${containerId}');`,
      }}
    />
  );
}
