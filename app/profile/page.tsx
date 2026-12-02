import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { SignOutButton } from "@/components/SignOutButton";

export const metadata: Metadata = {
  title: "My Profile — USA Attorneys",
  description: "Your USA Attorneys account profile.",
  robots: { index: false, follow: false },
};

export const dynamic = "force-dynamic";

export default async function ProfilePage() {
  const session = await getServerSession(authOptions);
  if (!session?.user) {
    redirect("/login");
  }
  const name = session.user.name ?? "Account";
  const email = session.user.email ?? "";
  const image = session.user.image ?? "";

  return (
    <section className="section-light">
      <div className="container">
        <div style={{ maxWidth: 560, margin: "0 auto" }}>
          <span className="eyebrow">Account</span>
          <h2 style={{ fontSize: 32, margin: "0 0 24px" }}>My Profile</h2>
          <div
            style={{
              background: "#fffdf8",
              border: "1px solid #e2d9c4",
              borderRadius: 14,
              padding: "26px 26px 22px",
              boxShadow: "0 10px 28px rgba(15,42,34,.08)",
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: 16, marginBottom: 20 }}>
              <span
                style={{
                  width: 64,
                  height: 64,
                  borderRadius: "50%",
                  border: "2px solid var(--gold)",
                  background: "var(--green)",
                  color: "var(--cream)",
                  display: "inline-flex",
                  alignItems: "center",
                  justifyContent: "center",
                  overflow: "hidden",
                  flex: "none",
                }}
              >
                {image ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={image}
                    alt=""
                    width={64}
                    height={64}
                    referrerPolicy="no-referrer"
                    style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }}
                  />
                ) : (
                  <svg width="34" height="34" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                    <path d="M12 12a5 5 0 1 0-5-5 5 5 0 0 0 5 5zm0 2c-3.9 0-8 2-8 5v3h16v-3c0-3-4.1-5-8-5z" />
                  </svg>
                )}
              </span>
              <span style={{ minWidth: 0 }}>
                <span style={{ display: "block", fontSize: 22, fontWeight: 700, color: "var(--ink)" }}>
                  {name}
                </span>
                <span style={{ display: "block", fontSize: 14.5, color: "var(--muted)" }}>{email}</span>
              </span>
            </div>
            <dl style={{ margin: "0 0 22px", display: "grid", gap: 10, fontSize: 15 }}>
              <div style={{ display: "flex", gap: 10 }}>
                <dt style={{ fontWeight: 700, color: "var(--ink)", minWidth: 110 }}>Name</dt>
                <dd style={{ margin: 0, color: "var(--muted)" }}>{name}</dd>
              </div>
              <div style={{ display: "flex", gap: 10 }}>
                <dt style={{ fontWeight: 700, color: "var(--ink)", minWidth: 110 }}>Email</dt>
                <dd style={{ margin: 0, color: "var(--muted)" }}>{email}</dd>
              </div>
              <div style={{ display: "flex", gap: 10 }}>
                <dt style={{ fontWeight: 700, color: "var(--ink)", minWidth: 110 }}>Sign-in</dt>
                <dd style={{ margin: 0, color: "var(--muted)" }}>
                  {image ? "Google account" : "Email account"}
                </dd>
              </div>
            </dl>
            <SignOutButton />
          </div>
        </div>
      </div>
    </section>
  );
}
