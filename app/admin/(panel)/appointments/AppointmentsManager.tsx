"use client";

import { useCallback, useEffect, useState } from "react";

interface Appointment {
  id: number;
  attorney_slug: string;
  attorney_name: string | null;
  attorney_city: string | null;
  visitor_name: string;
  visitor_email: string;
  visitor_phone: string;
  preferred_date: string;
  preferred_time: string;
  message: string;
  created_at: string;
}

export function AppointmentsManager() {
  const [items, setItems] = useState<Appointment[]>([]);
  const [loading, setLoading] = useState(true);

  const load = useCallback(async () => {
    setLoading(true);
    try {
      const d = await fetch("/api/admin?action=appointments&status=pending").then((x) => x.json());
      setItems(d.appointments || []);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { load(); }, [load]);

  async function act(id: number, approve: boolean) {
    const r = await fetch("/api/admin", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ action: approve ? "approve-appointment" : "reject-appointment", id }),
    });
    if (r.ok) setItems((xs) => xs.filter((x) => x.id !== id));
  }

  return (
    <>
      <h1 className="page-title">Appointments</h1>
      <p className="page-sub">Appointment requests visitors sent from attorney profiles.</p>
      {loading ? (
        <p className="admin-empty">Loading…</p>
      ) : items.length === 0 ? (
        <p className="admin-empty">Nothing waiting. 🎉</p>
      ) : (
        items.map((a) => (
          <div key={a.id} className="admin-card">
            <p>
              <strong>{a.visitor_name}</strong> ({a.visitor_email}
              {a.visitor_phone ? `, ${a.visitor_phone}` : ""}) wants an appointment with{" "}
              <strong>
                {a.attorney_name || a.attorney_slug}
                {a.attorney_city ? ` — ${a.attorney_city}` : ""}
              </strong>
            </p>
            {(a.preferred_date || a.preferred_time) && (
              <p>
                Preferred: <strong>{a.preferred_date || "any date"}</strong>
                {a.preferred_time ? ` at ${a.preferred_time}` : ""}
              </p>
            )}
            {a.message && <p style={{ fontStyle: "italic" }}>“{a.message}”</p>}
            <p className="muted">Submitted {new Date(a.created_at).toLocaleString()}</p>
            <div className="admin-btn-row">
              <button className="admin-btn solid" onClick={() => act(a.id, true)}>Approve</button>
              <button className="admin-btn danger" onClick={() => act(a.id, false)}>Reject</button>
            </div>
          </div>
        ))
      )}
    </>
  );
}
