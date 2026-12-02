/**
 * Appointment requests — visitors book an appointment with an attorney
 * from the attorney's profile page. Requests land as "pending" and are
 * approved/rejected in the admin panel.
 *
 * SERVER-ONLY (imports @libsql/client via ./db).
 */
import { getDb } from "./db";

let ensured: Promise<void> | null = null;

export function ensureAppointmentsTable(): Promise<void> {
  if (!ensured) {
    ensured = (async () => {
      const db = getDb();
      await db.execute(`
        CREATE TABLE IF NOT EXISTS appointment_requests (
          id INTEGER PRIMARY KEY AUTOINCREMENT,
          attorney_slug TEXT NOT NULL,
          visitor_name TEXT NOT NULL,
          visitor_email TEXT NOT NULL,
          visitor_phone TEXT NOT NULL DEFAULT '',
          preferred_date TEXT NOT NULL DEFAULT '',
          preferred_time TEXT NOT NULL DEFAULT '',
          message TEXT NOT NULL DEFAULT '',
          status TEXT NOT NULL DEFAULT 'pending',
          created_at TEXT NOT NULL DEFAULT (datetime('now'))
        )
      `);
    })();
  }
  return ensured;
}

export interface AppointmentInput {
  attorneySlug: string;
  visitorName: string;
  visitorEmail: string;
  visitorPhone: string;
  preferredDate: string;
  preferredTime: string;
  message: string;
}

export async function createAppointment(input: AppointmentInput): Promise<void> {
  await ensureAppointmentsTable();
  const db = getDb();
  await db.execute({
    sql: `INSERT INTO appointment_requests
            (attorney_slug, visitor_name, visitor_email, visitor_phone, preferred_date, preferred_time, message)
          VALUES (?, ?, ?, ?, ?, ?, ?)`,
    args: [
      input.attorneySlug,
      input.visitorName,
      input.visitorEmail,
      input.visitorPhone,
      input.preferredDate,
      input.preferredTime,
      input.message,
    ],
  });
}

export async function countPendingAppointments(): Promise<number> {
  await ensureAppointmentsTable();
  const db = getDb();
  const res = await db.execute(
    "SELECT COUNT(*) AS n FROM appointment_requests WHERE status = 'pending'"
  );
  return Number(res.rows[0]?.n ?? 0);
}

export async function setAppointmentStatus(
  id: number,
  status: "approved" | "rejected"
): Promise<void> {
  await ensureAppointmentsTable();
  const db = getDb();
  await db.execute({
    sql: "UPDATE appointment_requests SET status = ? WHERE id = ?",
    args: [status, id],
  });
}
