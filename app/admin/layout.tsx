import { redirect } from "next/navigation";
import { headers } from "next/headers";
import { createClient } from "@/lib/supabase/server";
import { isSupabaseConfigured } from "@/lib/supabase/config";

/**
 * Admin root layout — server-side auth guard.
 * Middleware also guards these routes, but we double-check here.
 */
export default async function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const headerList = await headers();
  const pathname = headerList.get("x-pathname") || "";
  if (pathname.startsWith("/admin/login")) {
    return <>{children}</>;
  }

  if (!isSupabaseConfigured()) {
    redirect("/admin/login");
  }

  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();

  if (!user) {
    redirect("/admin/login");
  }

  const { data: profile } = await supabase
    .from("profiles")
    .select("role, full_name")
    .eq("id", user.id)
    .single();

  if (!profile || !["ADMIN", "SUPER_ADMIN"].includes(profile.role)) {
    redirect("/admin/login?error=unauthorized");
  }

  return (
    <div
      className="min-h-screen"
      style={{ background: "#f8f4f0" }}
    >
      <AdminShell user={{ email: user.email || "", name: profile.full_name || "Admin" }}>
        {children}
      </AdminShell>
    </div>
  );
}

// ─── Admin Shell (sidebar + header) ─────────────────────────────────────────
import { AdminSidebar } from "@/components/admin/AdminSidebar";
import { AdminTopBar } from "@/components/admin/AdminTopBar";

function AdminShell({
  children,
  user,
}: {
  children: React.ReactNode;
  user: { email: string; name: string };
}) {
  return (
    <div className="flex h-screen overflow-hidden">
      <AdminSidebar />
      <div className="flex flex-col flex-1 overflow-hidden">
        <AdminTopBar user={user} />
        <main className="flex-1 overflow-y-auto p-6 md:p-8">
          {children}
        </main>
      </div>
    </div>
  );
}
