import { createAdminClient } from "@/lib/supabase/server";
import type { Json } from "@/types/database";

/** Audit log helper — server-side only (call from API routes / server actions). */
export async function logAudit(
  actorId: string | null,
  action: string,
  resource?: string,
  resourceId?: string,
  details?: Record<string, unknown>
) {
  const supabase = await createAdminClient();
  await supabase.from("audit_logs").insert({
    actor_id: actorId,
    action,
    resource: resource ?? null,
    resource_id: resourceId ?? null,
    details: (details as Json) || null,
  });
}
