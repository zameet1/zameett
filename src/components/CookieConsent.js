"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { CONSENT_STORAGE_KEY, setBrowserConsent } from "@/lib/attribution";
import { clearDisallowedTrackingIdentifiers, updateGoogleConsent } from "@/lib/consent";

export default function CookieConsent() {
  const dialogRef = useRef(null);
  const settingsTriggerRef = useRef(null);
  const restoreFocusRef = useRef(false);
  const savedPreferencesRef = useRef({ analytics: false, advertising: false });
  const [ready, setReady] = useState(false);
  const [visible, setVisible] = useState(false);
  const [managing, setManaging] = useState(false);
  const [hasSavedChoice, setHasSavedChoice] = useState(false);
  const [preferences, setPreferences] = useState({
    analytics: false,
    advertising: false,
  });

  useEffect(() => {
    try {
      const stored = JSON.parse(localStorage.getItem(CONSENT_STORAGE_KEY) || "null");
      if (stored && typeof stored === "object") {
        const saved = {
          analytics: stored.analytics === true,
          advertising: stored.advertising === true,
        };
        savedPreferencesRef.current = saved;
        setBrowserConsent(saved);
        clearDisallowedTrackingIdentifiers(saved);
        updateGoogleConsent(saved);
        queueMicrotask(() => {
          setPreferences(saved);
          setHasSavedChoice(true);
          setReady(true);
        });
        return;
      }
    } catch {
      try {
        localStorage.removeItem(CONSENT_STORAGE_KEY);
      } catch {
        // The banner still works when browser storage is blocked.
      }
    }
    queueMicrotask(() => {
      setVisible(true);
      setReady(true);
    });
  }, []);

  useEffect(() => {
    if (!visible) return undefined;
    const focusFrame = window.requestAnimationFrame(() => {
      const target = managing
        ? dialogRef.current?.querySelector(".cookie-preferences input:not([disabled])")
        : dialogRef.current?.querySelector(".cookie-consent-actions button:not([disabled])");
      target?.focus();
    });
    return () => window.cancelAnimationFrame(focusFrame);
  }, [visible, managing]);

  useEffect(() => {
    document.body.classList.toggle("cookie-consent-open", visible);
    if (!visible) return () => document.body.classList.remove("cookie-consent-open");

    function handleDialogKeyDown(event) {
      if (event.key === "Escape") {
        event.preventDefault();
        if (!hasSavedChoice) {
          dialogRef.current?.querySelector(".cookie-btn-secondary")?.click();
          return;
        }
        setPreferences(savedPreferencesRef.current);
        setManaging(false);
        setVisible(false);
        restoreFocusRef.current = true;
        return;
      }

      if (event.key !== "Tab") return;
      const focusable = [...(dialogRef.current?.querySelectorAll(
        'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])',
      ) || [])].filter((element) => element.getClientRects().length > 0);
      if (!focusable.length) return;
      const first = focusable[0];
      const last = focusable.at(-1);
      if (!dialogRef.current?.contains(document.activeElement)) {
        event.preventDefault();
        (event.shiftKey ? last : first).focus();
        return;
      }
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    }

    document.addEventListener("keydown", handleDialogKeyDown);
    return () => {
      document.removeEventListener("keydown", handleDialogKeyDown);
      document.body.classList.remove("cookie-consent-open");
    };
  }, [visible, hasSavedChoice]);

  useEffect(() => {
    if (!ready || visible || !restoreFocusRef.current) return undefined;
    const focusFrame = window.requestAnimationFrame(() => {
      settingsTriggerRef.current?.focus();
      restoreFocusRef.current = false;
    });
    return () => window.cancelAnimationFrame(focusFrame);
  }, [ready, visible]);

  function save(nextPreferences) {
    const previousPreferences = savedPreferencesRef.current;
    const requiresPrivacyReload =
      (previousPreferences.analytics && !nextPreferences.analytics) ||
      (previousPreferences.advertising && !nextPreferences.advertising);
    restoreFocusRef.current = true;
    savedPreferencesRef.current = nextPreferences;
    setBrowserConsent(nextPreferences);
    setPreferences(nextPreferences);
    setHasSavedChoice(true);
    setVisible(false);
    setManaging(false);
    try {
      localStorage.setItem(
        CONSENT_STORAGE_KEY,
        JSON.stringify({ ...nextPreferences, updatedAt: new Date().toISOString() }),
      );
    } catch {
      // Apply consent for this page even when preferences cannot be persisted.
    }
    clearDisallowedTrackingIdentifiers(nextPreferences);
    if (requiresPrivacyReload) {
      // A full reload reliably unloads already-executed GTM, OpenAI and Whop
      // runtimes. The denied choice is persisted before the next document can
      // consider loading any optional script.
      window.location.reload();
      return;
    }
    updateGoogleConsent(nextPreferences);
    window.dispatchEvent(new CustomEvent("zameett:consent", { detail: nextPreferences }));
    if (!nextPreferences.analytics || !nextPreferences.advertising) {
      window.setTimeout(() => clearDisallowedTrackingIdentifiers(nextPreferences), 500);
    }
  }

  function openSettings() {
    restoreFocusRef.current = true;
    setManaging(true);
    setVisible(true);
  }

  if (!ready) return null;

  if (!visible) {
    return (
      <button
        ref={settingsTriggerRef}
        type="button"
        className="cookie-settings-trigger"
        aria-haspopup="dialog"
        aria-controls="cookie-consent-dialog"
        onClick={openSettings}
      >
        Cookie settings
      </button>
    );
  }

  return (
    <section
      ref={dialogRef}
      id="cookie-consent-dialog"
      className="cookie-consent"
      role="dialog"
      aria-modal="true"
      aria-labelledby="cookie-consent-title"
    >
      <div className="cookie-consent-copy">
        <span>Your privacy</span>
        <h2 id="cookie-consent-title">Choose how we use cookies.</h2>
        <p>
          Essential cookies keep accounts and orders working. With your permission,
          analytics and advertising cookies help us improve Zameett and measure our ads.{" "}
          <Link href="/cookie-policy">Cookie policy</Link>
        </p>
      </div>

      {managing && (
        <div className="cookie-preferences" aria-label="Cookie preferences">
          <div>
            <span>
              <strong>Essential</strong>
              <small>Required for security, sign-in and orders.</small>
            </span>
            <b>Always on</b>
          </div>
          <label>
            <span>
              <strong>Analytics</strong>
              <small>Helps us understand site visits with Google Analytics and Metricool.</small>
            </span>
            <input
              type="checkbox"
              checked={preferences.analytics}
              onChange={(event) =>
                setPreferences((current) => ({
                  ...current,
                  analytics: event.target.checked,
                }))
              }
            />
          </label>
          <label>
            <span>
              <strong>Advertising</strong>
              <small>Measures campaigns and supports relevant advertising.</small>
            </span>
            <input
              type="checkbox"
              checked={preferences.advertising}
              onChange={(event) =>
                setPreferences((current) => ({
                  ...current,
                  advertising: event.target.checked,
                }))
              }
            />
          </label>
        </div>
      )}

      <div className="cookie-consent-actions">
        {managing ? (
          <>
            <button type="button" className="cookie-btn cookie-btn-primary" onClick={() => save(preferences)}>
              Save preferences
            </button>
            <button type="button" className="cookie-btn cookie-btn-secondary" onClick={() => save({ analytics: true, advertising: true })}>
              Accept all
            </button>
          </>
        ) : (
          <>
            <button type="button" className="cookie-btn cookie-btn-primary" onClick={() => save({ analytics: true, advertising: true })}>
              Accept all
            </button>
            <button type="button" className="cookie-btn cookie-btn-secondary" onClick={() => save({ analytics: false, advertising: false })}>
              Reject non-essential
            </button>
            <button type="button" className="cookie-manage" onClick={() => setManaging(true)}>
              Manage preferences
            </button>
          </>
        )}
      </div>
    </section>
  );
}
