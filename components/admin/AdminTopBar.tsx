"use client";

import { Bell, Menu } from "lucide-react";

export function AdminTopBar({ user }: { user: { email: string; name: string } }) {
  return (
    <header
      className="flex items-center justify-between px-6 py-4 border-b"
      style={{
        background: "#fff",
        borderColor: "var(--line)",
        boxShadow: "0 1px 4px rgba(79,13,48,.06)",
        minHeight: "64px",
      }}
    >
      {/* Mobile menu button (sidebar shown via Sheet in future iteration) */}
      <button className="md:hidden p-2" aria-label="Open menu">
        <Menu size={20} style={{ color: "var(--muted)" }} />
      </button>

      <div className="hidden md:block" />

      {/* Right side */}
      <div className="flex items-center gap-4">
        <button
          className="relative p-2 rounded-full"
          style={{ background: "var(--ivory-2)" }}
          aria-label="Notifications"
        >
          <Bell size={18} style={{ color: "var(--muted)" }} />
        </button>

        <div className="flex items-center gap-2">
          <div
            className="w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold"
            style={{ background: "var(--magenta-deep)", color: "var(--gold-soft)", fontFamily: "var(--ff-display)" }}
          >
            {(user.name[0] || "A").toUpperCase()}
          </div>
          <div className="hidden sm:block">
            <p className="m-0 text-sm font-semibold" style={{ color: "var(--heading)", fontFamily: "var(--ff-body)" }}>
              {user.name}
            </p>
            <p className="m-0 text-xs" style={{ color: "var(--muted)", fontFamily: "var(--ff-body)" }}>
              {user.email}
            </p>
          </div>
        </div>
      </div>
    </header>
  );
}
