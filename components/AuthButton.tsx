"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { useSession, signOut } from "next-auth/react";

function PersonIcon({ size = 21 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M12 12a5 5 0 1 0-5-5 5 5 0 0 0 5 5zm0 2c-3.9 0-8 2-8 5v3h16v-3c0-3-4.1-5-8-5z" />
    </svg>
  );
}

const circleStyle: React.CSSProperties = {
  width: 40,
  height: 40,
  borderRadius: "50%",
  border: "2px solid var(--gold)",
  background: "var(--green)",
  color: "var(--cream)",
  display: "inline-flex",
  alignItems: "center",
  justifyContent: "center",
  cursor: "pointer",
  padding: 0,
  overflow: "hidden",
  flex: "none",
};

export function AuthButton() {
  const { data: session, status } = useSession();
  const [open, setOpen] = useState(false);
  const [imgOk, setImgOk] = useState(true);
  const wrapRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (!open) return;
    function onDoc(e: MouseEvent) {
      if (wrapRef.current && !wrapRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    }
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") setOpen(false);
    }
    document.addEventListener("mousedown", onDoc);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDoc);
      document.removeEventListener("keydown", onKey);
    };
  }, [open ]);

  if (status === "loading") {
    return (
      <span style={{ ...circleStyle, cursor: "default", opacity: 0.55 }} aria-hidden="true">
        <PersonIcon />
      </span>
    );
  }

  if (!session?.user) {
    return (
      <Link href="/login" aria-label="Log In" title="Log In" style={circleStyle}>
        <PersonIcon />
      </Link>
    );
  }

  const name = session.user.name ?? "Account";
  const email = session.user.email ?? "";
  const image = session.user.image ?? "";

  return (
    <span ref={wrapRef} style={{ position: "relative", display: "inline-flex" }}>
      <button
        type="button"
        aria-label="Account menu"
        aria-haspopup="menu"
        aria-expanded={open}
        title={email || name}
        onClick={() => setOpen((v) => !v)}
        style={circleStyle}
      >
        {image && imgOk ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={image}
            alt=""
            width={40}
            height={40}
            referrerPolicy="no-referrer"
            onError={() => setImgOk(false)}
            style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }}
          />
        ) : (
          <PersonIcon />
        )}
      </button>
      {open && (
        <span
          role="menu"
          style={{
            position: "absolute",
            right: 0,
            top: 50,
            width: 232,
            background: "#fffdf8",
            border: "1px solid #e2d9c4",
            borderRadius: 12,
            boxShadow: "0 14px 34px rgba(15,42,34,.20)",
            overflow: "hidden",
            zIndex: 60,
            display: "block",
            textAlign: "left",
          }}
        >
          <span
            style={{
              display: "flex",
              gap: 10,
              alignItems: "center",
              padding: "12px 14px",
              background: "var(--paper)",
              borderBottom: "1px solid #e2d9c4",
            }}
          >
            <span
              style={{
                width: 34,
                height: 34,
                borderRadius: "50%",
                background: "var(--green)",
                color: "var(--cream)",
                display: "inline-flex",
                alignItems: "center",
                justifyContent: "center",
                flex: "none",
                overflow: "hidden",
              }}
            >
              {image && imgOk ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={image}
                  alt=""
                  width={34}
                  height={34}
                  referrerPolicy="no-referrer"
                  onError={() => setImgOk(false)}
                  style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }}
                />
              ) : (
                <PersonIcon size={18} />
              )}
            </span>
            <span style={{ minWidth: 0 }}>
              <span
                style={{
                  display: "block",
                  fontWeight: 700,
                  fontSize: 14,
                  color: "var(--ink)",
                  whiteSpace: "nowrap",
                  overflow: "hidden",
                  textOverflow: "ellipsis",
                  maxWidth: 160,
                }}
              >
                {name}
              </span>
              <span
                style={{
                  display: "block",
                  fontSize: 12,
                  color: "var(--muted)",
                  whiteSpace: "nowrap",
                  overflow: "hidden",
                  textOverflow: "ellipsis",
                  maxWidth: 160,
                }}
              >
                {email}
              </span>
            </span>
          </span>
          <span style={{ display: "block", padding: 6 }}>
            <Link
              href="/profile"
              role="menuitem"
              onClick={() => setOpen(false)}
              style={{
                display: "flex",
                alignItems: "center",
                gap: 9,
                padding: "9px 10px",
                borderRadius: 8,
                fontSize: 14,
                color: "var(--ink)",
                textDecoration: "none",
              }}
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                <circle cx="12" cy="8" r="4" />
                <path d="M4 21c0-4 3.6-6 8-6s8 2 8 6" />
              </svg>
              Profile
            </Link>
            <button
              type="button"
              role="menuitem"
              onClick={() => signOut({ callbackUrl: "/" })}
              style={{
                display: "flex",
                alignItems: "center",
                gap: 9,
                padding: "9px 10px",
                borderRadius: 8,
                fontSize: 14,
                color: "var(--ink)",
                background: "transparent",
                border: "none",
                borderTop: "1px solid #efe8d6",
                width: "100%",
                cursor: "pointer",
                fontFamily: "inherit",
                textAlign: "left",
              }}
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
                <path d="m16 17 5-5-5-5" />
                <path d="M21 12H9" />
              </svg>
              Sign Out
            </button>
          </span>
        </span>
      )}
    </span>
  );
}
