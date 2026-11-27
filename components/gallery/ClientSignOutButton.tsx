"use client";

import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import { LogOut } from "lucide-react";

export function ClientSignOutButton() {
  const router = useRouter();

  const handleSignOut = async () => {
    const supabase = createClient();
    await supabase.auth.signOut();
    router.push("/client/login");
    router.refresh();
  };

  return (
    <button
      onClick={handleSignOut}
      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-semibold border transition hover:bg-black/5"
      style={{
        borderColor: "var(--line)",
        color: "var(--heading)",
        background: "var(--card)",
        fontFamily: "var(--ff-body)",
        cursor: "pointer",
      }}
    >
      <LogOut size={14} /> Sign Out
    </button>
  );
}
