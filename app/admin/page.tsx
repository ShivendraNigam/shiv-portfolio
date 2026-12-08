import type { Metadata } from "next";
import { db, isSupabaseConfigured } from "@/lib/db";
import { isAdmin, isAdminConfigured } from "@/lib/auth";
import { AdminLogin, AdminInbox } from "./AdminClient";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Admin", robots: { index: false, follow: false } };

export default async function AdminPage() {
  if (!isAdminConfigured()) {
    return (
      <Shell>
        <h1 className="text-3xl font-bold">Admin is not set up</h1>
        <p className="mt-3 text-muted">
          Add <code className="text-accent">ADMIN_PASSWORD</code> and <code className="text-accent">ADMIN_SESSION_SECRET</code> to your
          <code className="text-accent"> .env.local</code>, then restart the server.
        </p>
      </Shell>
    );
  }
  if (!(await isAdmin())) {
    return (
      <Shell>
        <AdminLogin />
      </Shell>
    );
  }
  const inquiries = await db.listInquiries();
  return (
    <Shell wide>
      <AdminInbox initial={inquiries} storage={isSupabaseConfigured ? "Supabase" : "Local JSON (.data/)"} />
    </Shell>
  );
}

function Shell({ children, wide }: { children: React.ReactNode; wide?: boolean }) {
  return (
    <main className={`mx-auto min-h-screen px-5 py-16 md:px-10 ${wide ? "max-w-6xl" : "max-w-md"}`}>
      <a href="/" className="label text-muted hover:text-accent">← Back to site</a>
      <div className="mt-10">{children}</div>
    </main>
  );
}
