"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import { readBrowserConsent } from "@/lib/attribution";
import { PUBLIC_STATIC_ROUTES, SITE_URL } from "@/lib/seo";

// Public Web pixel ID supplied by Metricool for Zameett.
const pixelId = "295d4d4ad278c2dd27e6be5756e875a4";
const contentPath = /^\/(?:blog\/(?:topics\/)?|services\/|solutions\/)[a-z0-9-]+$/;

export default function MetricoolAnalytics() {
  const pathname = usePathname();
  const lastView = useRef(null);

  useEffect(() => {
    if (window.location.origin !== SITE_URL) return;
    if (!PUBLIC_STATIC_ROUTES.includes(pathname === "/" ? "" : pathname) && !contentPath.test(pathname)) {
      lastView.current = null;
      return;
    }

    function trackPage() {
      if (!readBrowserConsent().analytics || lastView.current === pathname) return;
      if (window.location.pathname !== pathname || document.querySelector('meta[name="robots" i][content*="noindex" i]')) return;
      // Send only the public page address, without query strings, fragments or referral URLs.
      const pixel = new Image();
      pixel.referrerPolicy = "origin";
      pixel.src = "https://tracker.metricool.com/c3po.jpg?" + new URLSearchParams({
        hash: pixelId,
        u: SITE_URL + pathname,
      });
      lastView.current = pathname;
    }

    trackPage();
    window.addEventListener("zameett:consent", trackPage);
    return () => window.removeEventListener("zameett:consent", trackPage);
  }, [pathname]);

  return null;
}
