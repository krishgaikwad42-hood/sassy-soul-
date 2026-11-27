import type { Metadata } from "next";
import { createClient } from "@/lib/supabase/server";
import { isDriveConfigured } from "@/lib/google-drive/client";
import { notFound } from "next/navigation";
import { DrivePanel } from "@/components/admin/DrivePanel";

export const metadata: Metadata = { title: "Drive Sync — Admin" };

export default async function WeddingDrivePage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const supabase = await createClient();

  const { data: wedding } = await supabase
    .from("weddings")
    .select("id,couple_name,drive_folder_id,last_synced_at")
    .eq("id", id)
    .single();

  if (!wedding) notFound();

  return (
    <div className="max-w-2xl">
      <h1 style={{ fontFamily: "var(--ff-display)", fontSize: "1.8rem", color: "var(--heading)", marginBottom: ".5rem" }}>
        Drive Sync
      </h1>
      <p style={{ color: "var(--muted)", fontFamily: "var(--ff-body)", marginBottom: "2rem" }}>
        {wedding.couple_name}
      </p>

      <DrivePanel
        weddingId={wedding.id}
        weddingName={wedding.couple_name}
        driveFolderId={wedding.drive_folder_id}
        lastSyncedAt={wedding.last_synced_at}
        driveConfigured={isDriveConfigured()}
      />
    </div>
  );
}
