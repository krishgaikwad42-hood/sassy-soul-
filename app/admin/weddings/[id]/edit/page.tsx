import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { createClient } from "@/lib/supabase/server";
import { WeddingForm } from "@/components/admin/WeddingForm";

export const metadata: Metadata = { title: "Edit Wedding — Admin" };

export default async function EditWeddingPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const supabase = await createClient();
  const { data: wedding } = await supabase.from("weddings").select("*").eq("id", id).single();

  if (!wedding) notFound();

  return (
    <div className="max-w-4xl">
      <Link
        href={`/admin/weddings/${id}`}
        className="inline-flex items-center gap-1.5 text-sm mb-4"
        style={{ color: "var(--muted)", fontFamily: "var(--ff-body)" }}
      >
        <ArrowLeft size={15} /> Back to {wedding.couple_name}
      </Link>
      <h1 style={{ fontFamily: "var(--ff-display)", fontSize: "1.8rem", color: "var(--heading)", margin: "0 0 1.5rem" }}>
        Edit: {wedding.couple_name}
      </h1>
      <WeddingForm
        initial={{
          id: wedding.id,
          couple_name: wedding.couple_name,
          slug: wedding.slug,
          bride_name: wedding.bride_name || "",
          groom_name: wedding.groom_name || "",
          wedding_date: wedding.wedding_date || "",
          location: wedding.location || "",
          venue: wedding.venue || "",
          description: wedding.description || "",
          story: wedding.story || "",
          cover_image_url: wedding.cover_image_url || "",
          status: wedding.status,
          drive_folder_id: wedding.drive_folder_id || "",
          private_gallery_enabled: wedding.private_gallery_enabled,
          downloads_enabled: wedding.downloads_enabled,
          featured: wedding.featured,
        }}
      />
    </div>
  );
}
