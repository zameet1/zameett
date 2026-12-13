"use client";

import { useEffect } from "react";
import { readBrowserConsent, setBrowserConsent } from "@/lib/attribution";
import { shouldLoadAdvertisingSdk } from "@/lib/consent";

const PIXEL_ID = "UKu4iWofatp6NA8DqXpCd2";
const SDK_URL = "https://bzrcdn.openai.com/sdk/oaiq.min.js";

function ensurePixelQueue() {
  if (typeof window.oaiq === "function") return window.oaiq;
  const queue = (...args) => queue.q.push(args);
  queue.q = [];
  window.oaiq = queue;
  return queue;
}

export default function OpenAIAdsPixel() {
  useEffect(() => {
    function applyConsent(value) {
      const consent = setBrowserConsent(value);
      if (!shouldLoadAdvertisingSdk(consent)) {
        window.oaiq?.("consent", false);
        return;
      }

      const oaiq = ensurePixelQueue();
      if (!window.__zameettOpenAIAdsPixelInitialized) {
        oaiq("consent", false);
        oaiq("init", { pixelId: PIXEL_ID, debug: false });
        window.__zameettOpenAIAdsPixelInitialized = true;
      }
      oaiq("consent", consent.advertising);

      if (!document.getElementById("openai-ads-measurement-pixel")) {
        const script = document.createElement("script");
        script.id = "openai-ads-measurement-pixel";
        script.async = true;
        script.src = SDK_URL;
        document.head.appendChild(script);
      }
    }

    function updateConsent(event) {
      applyConsent(event.detail);
    }

    applyConsent(readBrowserConsent());
    window.addEventListener("zameett:consent", updateConsent);
    return () => window.removeEventListener("zameett:consent", updateConsent);
  }, []);

  return null;
}
