"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard, Heart, Users, Image, FolderSync, Briefcase,
  Star, MessageSquare, Calendar, Settings, FileText, LogOut, Camera
} from "lucide-react";
import { createClient } from "@/lib/supabase/client";
import { useRouter } from "next/navigation";

const NAV = [
  { label: "Overview",      href: "/admin",              icon: LayoutDashboard },
  { label: "Weddings",      href: "/admin/weddings",     icon: Heart },
  { label: "Portfolio",     href: "/admin/portfolio",    icon: Camera },
  { label: "Clients",       href: "/admin/clients",      icon: Users },
  { label: "Media",         href: "/admin/media",        icon: Image },
  { label: "Google Drive",  href: "/admin/drive",        icon: FolderSync },
  { label: "Packages",      href: "/admin/packages",     icon: Briefcase },
  { label: "Testimonials",  href: "/admin/testimonials", icon: Star },
  { label: "Enquiries",     href: "/admin/enquiries",    icon: MessageSquare },
  { label: "Bookings",      href: "/admin/bookings",     icon: Calendar },
  { label: "Settings",      href: "/admin/settings",     icon: Settings },
  { label: "Audit Logs",    href: "/admin/audit",        icon: FileText },
];

export function AdminSidebar() {
  const pathname = usePathname();
  const router   = useRouter();

  const handleLogout = async () => {
    const supabase = createClient();
    await supabase.auth.signOut();
    router.push("/admin/login");
  };

  return (
    <aside
      className="hidden md:flex flex-col w-64 h-full border-r overflow-y-auto"
      style={{ background: "var(--magenta-deep)", borderColor: "rgba(232,207,143,.12)" }}
    >
      {/* Brand */}
      <div
        className="p-5 border-b"
        style={{ borderColor: "rgba(232,207,143,.15)" }}
      >
        <p className="text-xs font-bold tracking-widest uppercase m-0" style={{ color: "var(--gold-soft)", fontFamily: "var(--ff-body)" }}>
          Admin Panel
        </p>
        <h1 className="text-sm mt-1 m-0" style={{ fontFamily: "var(--ff-display)", color: "#fff", lineHeight: 1.3 }}>
          Sassy Soul Creation<br/>
          <span style={{ color: "var(--gold-soft)", fontSize: ".85em" }}>PhotoFilms</span>
        </h1>
      </div>

      {/* Nav */}
      <nav className="flex-1 p-3" aria-label="Admin navigation">
        <ul className="list-none m-0 p-0 space-y-0.5">
          {NAV.map(({ label, href, icon: Icon }) => {
            const active = href === "/admin" ? pathname === "/admin" : pathname.startsWith(href);
            return (
              <li key={href}>
                <Link
                  href={href}
                  className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-colors"
                  style={{
                    background: active ? "rgba(232,207,143,.15)" : "transparent",
                    color:      active ? "var(--gold-soft)"        : "rgba(255,255,255,.65)",
                    fontFamily: "var(--ff-body)",
                  }}
                >
                  <Icon size={16} style={{ flexShrink: 0 }} />
                  {label}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>

      {/* Logout */}
      <div className="p-3 border-t" style={{ borderColor: "rgba(232,207,143,.12)" }}>
        <button
          onClick={handleLogout}
          className="flex items-center gap-3 w-full px-3 py-2.5 rounded-xl text-sm font-medium transition-colors"
          style={{ color: "rgba(255,255,255,.5)", fontFamily: "var(--ff-body)", background: "transparent", border: "none", cursor: "pointer" }}
        >
          <LogOut size={16} />
          Sign Out
        </button>
      </div>
    </aside>
  );
}
