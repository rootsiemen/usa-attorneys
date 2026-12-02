"use client";

import Link from "next/link";
import { useState } from "react";
import { useSession } from "next-auth/react";

function Stars({ value, size = 19 }: { value: number; size?: number }) {
  return (
    <span aria-hidden="true" style={{ color: "var(--gold)", letterSpacing: 2, fontSize: size, lineHeight: 1 }}>
      {"★".repeat(Math.round(value))}
      <span style={{ color: "#b9ac8d" }}>{"★".repeat(Math.max(0, 5 - Math.round(value)))}</span>
    </span>
  );
}

export function AttorneyRating({
  slug,
  adminStars = 0,
  initialAverage = 0,
  initialCount = 0,
  initialMine = 0,
}: {
  slug: string;
  adminStars?: number;
  initialAverage?: number;
  initialCount?: number;
  initialMine?: number;
}) {
  const { status } = useSession();
  const [average, setAverage] = useState(initialAverage);
  const [count, setCount] = useState(initialCount);
  const [mine, setMine] = useState(initialMine);
  const [hover, setHover] = useState(0);
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState<string | null>(null);

  async function rate(n: number) {
    setBusy(true);
    setMsg(null);
    try {
      const r = await fetch("/api/ratings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ attorneySlug: slug, rating: n }),
      });
      const d = await r.json().catch(() => ({}));
      if (!r.ok) throw new Error(d.error || "Could not save your rating");
      setAverage(d.average ?? average);
      setCount(d.count ?? count);
      setMine(n);
      setMsg("Thanks — your rating was saved ✓");
    } catch (e) {
      setMsg(e instanceof Error ? e.message : "Could not save your rating");
    } finally {
      setBusy(false);
    }
  }

  return (
    <div style={{ marginTop: 10 }}>
      {adminStars > 0 && (
        <p style={{ margin: "0 0 4px", display: "flex", alignItems: "center", gap: 8 }}>
          <Stars value={adminStars} />
          <span style={{ fontSize: 13, fontWeight: 600, color: "var(--green)" }}>
            Directory Rating
          </span>
        </p>
      )}
      <p style={{ margin: 0, display: "flex", alignItems: "center", gap: 8, flexWrap: "wrap" }}>
        <Stars value={average} />
        <span style={{ fontSize: 14, color: "var(--ink)" }}>
          {count > 0 ? (
            <>
              <strong>{average.toFixed(1)}</strong> · {count} customer rating{count === 1 ? "" : "s"}
            </>
          ) : (
            "No customer ratings yet"
          )}
        </span>
      </p>
      <div style={{ marginTop: 6, display: "flex", alignItems: "center", gap: 4, flexWrap: "wrap" }}>
        <span style={{ fontSize: 13.5, color: "var(--muted)", marginRight: 2 }}>
          {mine > 0 ? `Your rating: ${mine}/5 — tap to change:` : "Rate this attorney:"}
        </span>
        {status === "authenticated" ? (
          [1, 2, 3, 4, 5].map((n) => (
            <button
              key={n}
              type="button"
              disabled={busy}
              aria-label={`Rate ${n} star${n === 1 ? "" : "s"}`}
              onMouseEnter={() => setHover(n)}
              onMouseLeave={() => setHover(0)}
              onClick={() => rate(n)}
              style={{
                background: "none",
                border: "none",
                cursor: "pointer",
                padding: 2,
                fontSize: 21,
                lineHeight: 1,
                color: n <= (hover || mine) ? "var(--gold)" : "#b9ac8d",
              }}
            >
              ★
            </button>
          ))
        ) : (
          <Link href="/login" style={{ fontSize: 13.5, fontWeight: 600 }}>
            Log in to rate
          </Link>
        )}
        {msg && <span style={{ fontSize: 13, color: "var(--green)", marginLeft: 6 }}>{msg}</span>}
      </div>
    </div>
  );
}
