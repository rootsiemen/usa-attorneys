"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

type Admin = { id: number; email: string; created_at: string };

export function AdminsManager({
  admins,
  ownerEmail,
  currentEmail,
}: {
  admins: Admin[];
  ownerEmail: string;
  currentEmail: string;
}) {
  const router = useRouter();
  const isOwner = currentEmail === ownerEmail;
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState<{ ok: boolean; text: string } | null>(null);

  async function create(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true);
    setMsg(null);
    try {
      const r = await fetch("/api/admin", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: "create-admin", email, password }),
      });
      const d = await r.json().catch(() => ({}));
      if (!r.ok) throw new Error(d.error || "Could not create the admin");
      setEmail("");
      setPassword("");
      setMsg({ ok: true, text: "Admin created. They can now log in at /admin/login with this email and password." });
      router.refresh();
    } catch (err) {
      setMsg({ ok: false, text: err instanceof Error ? err.message : "Could not create the admin" });
    } finally {
      setBusy(false);
    }
  }

  async function remove(target: string) {
    if (!window.confirm(`Remove admin ${target}? They will no longer be able to log in.`)) return;
    setBusy(true);
    setMsg(null);
    try {
      const r = await fetch("/api/admin", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: "delete-admin", email: target }),
      });
      const d = await r.json().catch(() => ({}));
      if (!r.ok) throw new Error(d.error || "Could not remove the admin");
      setMsg({ ok: true, text: `Admin ${target} removed.` });
      router.refresh();
    } catch (err) {
      setMsg({ ok: false, text: err instanceof Error ? err.message : "Could not remove the admin" });
    } finally {
      setBusy(false);
    }
  }

  return (
    <>
      <h1 className="page-title">Admins</h1>
      <p className="page-sub">
        People who can log in to this admin panel. {admins.length} total.
        {!isOwner && " Only the owner can add or remove admins."}
      </p>

      {msg && (
        <p style={{ color: msg.ok ? "var(--gold-2)" : "#fb7185", fontWeight: 600, margin: "0 0 16px" }}>
          {msg.text}
        </p>
      )}

      <div className="admin-card" style={{ padding: 0, overflowX: "auto", marginBottom: 22 }}>
        <table className="admin-table">
          <thead>
            <tr>
              <th>Email</th>
              <th>Role</th>
              <th>Added</th>
              {isOwner && <th></th>}
            </tr>
          </thead>
          <tbody>
            {admins.map((a) => (
              <tr key={a.id}>
                <td>{a.email}</td>
                <td>{a.email === ownerEmail ? "Owner" : "Admin"}</td>
                <td>{a.created_at ? new Date(a.created_at).toLocaleDateString() : "—"}</td>
                {isOwner && (
                  <td style={{ textAlign: "right" }}>
                    {a.email !== ownerEmail && (
                      <button
                        type="button"
                        className="admin-btn"
                        disabled={busy}
                        onClick={() => remove(a.email)}
                      >
                        Remove
                      </button>
                    )}
                  </td>
                )}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {isOwner && (
        <div className="admin-card">
          <h2 style={{ marginTop: 0, fontSize: 19 }}>Add a new admin</h2>
          <form onSubmit={create}>
            <label className="admin-label">Email</label>
            <input
              type="email"
              className="admin-input"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              autoComplete="off"
              placeholder="person@example.com"
            />
            <label className="admin-label">Password (min 10 characters)</label>
            <input
              type="password"
              className="admin-input"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              minLength={10}
              autoComplete="new-password"
            />
            <div className="admin-btn-row" style={{ marginTop: 18 }}>
              <button type="submit" className="admin-btn solid" disabled={busy}>
                {busy ? "Working…" : "Create Admin"}
              </button>
            </div>
          </form>
        </div>
      )}
    </>
  );
}
