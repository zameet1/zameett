"use client";

import Link from "next/link";
import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { FiMessageCircle } from "react-icons/fi";
import { WHATSAPP_URL } from "@/lib/contactLinks";
import { briefHref } from "@/lib/briefLinks";
import TrackedContactLink from "@/components/TrackedContactLink";

const EXCLUDED_ROUTE_PREFIXES = [
  "/contact",
  "/account",
  "/admin",
  "/auth",
  "/sign-in",
  "/reset-password",
  "/shop",
];

function isExcludedRoute(pathname) {
  return EXCLUDED_ROUTE_PREFIXES.some(
    (route) => pathname === route || pathname.startsWith(`${route}/`),
  );
}

export default function MobileContactBar() {
  const pathname = usePathname() || "";
  const excluded = isExcludedRoute(pathname);

  useEffect(() => {
    document.body.classList.toggle("mobile-contact-bar-active", !excluded);
    return () => document.body.classList.remove("mobile-contact-bar-active");
  }, [excluded]);

  if (excluded) return null;

  return (
    <aside className="mobile-contact-bar" aria-label="Quick project contact">
      <Link className="mobile-contact-primary" href={briefHref(pathname)}>
        Start Your Brief <span aria-hidden="true">→</span>
      </Link>
      <TrackedContactLink
        className="mobile-contact-whatsapp"
        href={WHATSAPP_URL}
        target="_blank"
        rel="noopener noreferrer"
        channel="whatsapp"
        eventLocation="mobile_sticky_contact_bar"
        aria-label="Contact Zameett on WhatsApp (opens in a new tab)"
      >
        <FiMessageCircle aria-hidden="true" />
        <span>WhatsApp</span>
      </TrackedContactLink>
    </aside>
  );
}
