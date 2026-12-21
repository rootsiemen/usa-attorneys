"use client";

import Script from "next/script";
import { usePathname } from "next/navigation";

/**
 * AdSense loads only on content pages. Legal, trust, account, and
 * form pages (privacy, terms, about, editorial policy, contact,
 * login, admin, claim, list-your-firm) never load the ad script.
 */
const NO_AD_PREFIXES = [
  "/about",
  "/contact",
  "/privacy-policy",
  "/terms",
  "/editorial-policy",
  "/login",
  "/admin",
  "/claim",
  "/list-your-firm",
  "/forgot-password",
  "/reset-password",
];

export function AdSenseScript() {
  const pathname = usePathname() || "/";
  if (NO_AD_PREFIXES.some((p) => pathname === p || pathname.startsWith(`${p}/`))) {
    return null;
  }
  return (
    <Script
      async
      src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-9075805757065172"
      crossOrigin="anonymous"
      strategy="afterInteractive"
    />
  );
}
