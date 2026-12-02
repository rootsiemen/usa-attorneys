"use client";

import { useState } from "react";

const inputStyle: React.CSSProperties = {
  width: "100%",
  padding: "11px 13px",
  border: "1px solid #d8cfb6",
  borderRadius: 10,
  fontSize: 15,
  fontFamily: "inherit",
  background: "#fffdf8",
  color: "var(--ink)",
  boxSizing: "border-box",
};

const labelStyle: React.CSSProperties = {
  display: "block",
  fontSize: 13.5,
  fontWeight: 700,
  color: "var(--ink)",
  margin: "0 0 6px",
};

export function AppointmentForm({
  slug,
  attorneyName,
}: {
  slug: string;
  attorneyName: string;
}) {
  const [form, setForm] = useState({ name: "", email: "", phone: "", date: "", time: "", message: "" });
  const [busy, setBusy] = useState(false);
  const [done, setDone] = useState(false);
  const [error, setError] = useState<string | null>(null);

  function set(key: keyof typeof form) {
    return (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
      setForm((f) => ({ ...f, [key]: e.target.value }));
  }

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true);
    setError(null);
    try {
      const r = await fetch("/api/appointments", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ attorneySlug: slug, ...form }),
      });
      const d = await r.json().catch(() => ({}));
      if (!r.ok) throw new Error(d.error || "Could not send your request");
      setDone(true);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not send your request");
    } finally {
      setBusy(false);
    }
  }

  if (done) {
    return (
      <p className="notice">
        ✓ Your appointment request was sent. {attorneyName}&rsquo;s office will
        confirm the time by email — please also call the firm if your matter is
        urgent.
      </p>
    );
  }

  return (
    <form onSubmit={submit} style={{ maxWidth: 560 }}>
      <div style={{ display: "grid", gap: 14 }}>
        <div>
          <label style={labelStyle} htmlFor="appt-name">Your name *</label>
          <input id="appt-name" style={inputStyle} value={form.name} onChange={set("name")} required autoComplete="name" />
        </div>
        <div>
          <label style={labelStyle} htmlFor="appt-email">Email *</label>
          <input id="appt-email" style={inputStyle} type="email" value={form.email} onChange={set("email")} required autoComplete="email" />
        </div>
        <div>
          <label style={labelStyle} htmlFor="appt-phone">Phone</label>
          <input id="appt-phone" style={inputStyle} type="tel" value={form.phone} onChange={set("phone")} autoComplete="tel" />
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 }}>
          <div>
            <label style={labelStyle} htmlFor="appt-date">Preferred date</label>
            <input id="appt-date" style={inputStyle} type="date" value={form.date} onChange={set("date")} />
          </div>
          <div>
            <label style={labelStyle} htmlFor="appt-time">Preferred time</label>
            <input id="appt-time" style={inputStyle} type="time" value={form.time} onChange={set("time")} />
          </div>
        </div>
        <div>
          <label style={labelStyle} htmlFor="appt-msg">What is your case about?</label>
          <textarea id="appt-msg" style={{ ...inputStyle, minHeight: 90, resize: "vertical" }} value={form.message} onChange={set("message")} />
        </div>
      </div>
      {error && <p style={{ color: "#b3261e", fontSize: 14, margin: "12px 0 0" }}>{error}</p>}
      <button
        type="submit"
        className="btn btn-burgundy"
        disabled={busy}
        style={{ marginTop: 16, cursor: "pointer" }}
      >
        {busy ? "Sending…" : "Request Appointment"}
      </button>
    </form>
  );
}
