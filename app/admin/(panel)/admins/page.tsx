import { getDb, isDbConfigured } from "@/lib/db";
import { ensureAdminTables, OWNER_EMAIL } from "@/lib/admin-auth";
import { requireAdmin } from "../require-admin";
import { AdminsManager } from "./AdminsManager";

export const dynamic = "force-dynamic";

export default async function AdminsPage() {
  const currentEmail = await requireAdmin();
  let admins: { id: number; email: string; created_at: string }[] = [];
  if (isDbConfigured()) {
    await ensureAdminTables();
    const db = getDb();
    const res = await db.execute(
      "SELECT id, email, created_at FROM admin_users ORDER BY created_at ASC"
    );
    admins = res.rows.map((r) => ({
      id: Number(r.id),
      email: String(r.email),
      created_at: String(r.created_at ?? ""),
    }));
  }
  return (
    <AdminsManager admins={admins} ownerEmail={OWNER_EMAIL} currentEmail={currentEmail} />
  );
}
