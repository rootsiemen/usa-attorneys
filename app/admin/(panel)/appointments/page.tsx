import { requireAdmin } from "../require-admin";
import { AppointmentsManager } from "./AppointmentsManager";

export const dynamic = "force-dynamic";

export default async function AppointmentsPage() {
  await requireAdmin();
  return <AppointmentsManager />;
}
