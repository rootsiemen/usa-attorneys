"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

const STORAGE_KEY = "usa-cookie-consent";

type Choice = "accepted" | "rejected";

function applyConsent(choice: Choice) {
  const granted = choice === "accepted" ? "granted" : "denied";
  const w = window as unknown as {
    gtag?: (...args: unknown[]) => void;
    dataLayer?: unknown[];
  };
  w.dataLayer = w.dataLayer || [];
  if (typeof w.gtag === "function") {
    w.gtag("consent", "update", {
      ad_storage: granted,
      ad_user_data: granted,
      ad_personalization: granted,
      analytics_storage: granted,
    });
  }
}

export function CookieConsent() {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved === "accepted" || saved === "rejected") {
        applyConsent(saved);
        setVisible(false);
      }
    } catch {
      // localStorage unavailable — banner stays visible.
    }
    const reopen = () => setVisible(true);
    window.addEventListener("open-cookie-settings", reopen);
    return () => window.removeEventListener("open-cookie-settings", reopen);
  }, []);

  function choose(choice: Choice) {
    try {
      window.localStorage.setItem(STORAGE_KEY, choice);
    } catch {
      // Choice still applies for this visit.
    }
    applyConsent(choice);
    setVisible(false);
  }

  if (!visible) return null;

  return (
    <div
      role="dialog"
      aria-label="Cookie consent"
      style={{
        position: "fixed",
        left: 16,
        right: 16,
        bottom: 16,
        zIndex: 9999,
        maxWidth: 720,
        margin: "0 auto",
        background: "#111827",
        color: "#f9fafb",
        borderRadius: 16,
        padding: "20px 22px",
        boxShadow: "0 18px 50px rgba(0,0,0,.35)",
      }}
    >
      <p style={{ margin: "0 0 8px", fontWeight: 700, fontSize: 17 }}>
        We use cookies
      </p>
      <p style={{ margin: "0 0 16px", lineHeight: 1.55, fontSize: 15 }}>
        We use cookies and similar technologies for essential site
        functionality, analytics, and advertising. You can accept all
        cookies, or reject all non-essential cookies — only necessary
        cookies will be used if you reject. Read our{" "}
        <Link
          href="/privacy-policy"
          style={{ color: "#fbbf24", textDecoration: "underline" }}
        >
          Privacy Policy
        </Link>{" "}
        and manage your cookie settings at any time from the footer.
      </p>
      <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
        <button
          type="button"
          onClick={() => choose("accepted")}
          style={{
            flex: "1 1 160px",
            padding: "12px 18px",
            borderRadius: 999,
            border: "2px solid #fbbf24",
            background: "#fbbf24",
            color: "#111827",
            fontWeight: 800,
            fontSize: 15,
            cursor: "pointer",
          }}
        >
          Accept all
        </button>
        <button
          type="button"
          onClick={() => choose("rejected")}
          style={{
            flex: "1 1 160px",
            padding: "12px 18px",
            borderRadius: 999,
            border: "2px solid #fbbf24",
            background: "transparent",
            color: "#f9fafb",
            fontWeight: 800,
            fontSize: 15,
            cursor: "pointer",
          }}
        >
          Reject all
        </button>
      </div>
    </div>
  );
}

export function CookieSettingsButton() {
  return (
    <button
      type="button"
      onClick={() => window.dispatchEvent(new Event("open-cookie-settings"))}
      style={{
        background: "none",
        border: 0,
        padding: 0,
        font: "inherit",
        color: "inherit",
        cursor: "pointer",
        textAlign: "left",
      }}
    >
      Cookie Settings
    </button>
  );
}
