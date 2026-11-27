"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { slugify } from "@/lib/utils";
import { Save, AlertCircle } from "lucide-react";

export interface WeddingFormValues {
  id?: string;
  couple_name: string;
  slug: string;
  bride_name: string;
  groom_name: string;
  wedding_date: string;
  location: string;
  venue: string;
  description: string;
  story: string;
  cover_image_url: string;
  status: "DRAFT" | "PUBLISHED" | "ARCHIVED";
  drive_folder_id: string;
  private_gallery_enabled: boolean;
  downloads_enabled: boolean;
  featured: boolean;
}

export function WeddingForm({ initial }: { initial?: Partial<WeddingFormValues> }) {
  const router = useRouter();
  const isEdit = Boolean(initial?.id);

  const [form, setForm] = useState<WeddingFormValues>({
    id: initial?.id,
    couple_name: initial?.couple_name || "",
    slug: initial?.slug || "",
    bride_name: initial?.bride_name || "",
    groom_name: initial?.groom_name || "",
    wedding_date: initial?.wedding_date ? String(initial.wedding_date).slice(0, 10) : "",
    location: initial?.location || "",
    venue: initial?.venue || "",
    description: initial?.description || "",
    story: initial?.story || "",
    cover_image_url: initial?.cover_image_url || "",
    status: initial?.status || "DRAFT",
    drive_folder_id: initial?.drive_folder_id || "",
    private_gallery_enabled: initial?.private_gallery_enabled ?? false,
    downloads_enabled: initial?.downloads_enabled ?? false,
    featured: initial?.featured ?? false,
  });

  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setError("");

    try {
      const endpoint = isEdit ? `/api/admin/weddings/${initial!.id}` : "/api/admin/weddings";
      const method = isEdit ? "PATCH" : "POST";

      const res = await fetch(endpoint, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();

      if (!res.ok) {
        setError(data.error || "Failed to save wedding");
        setSaving(false);
        return;
      }

      const targetId = data.wedding?.id || initial?.id;
      router.push(targetId ? `/admin/weddings/${targetId}` : "/admin/weddings");
      router.refresh();
    } catch {
      setError("Network error while saving wedding.");
      setSaving(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="admin-card space-y-6">
      {error && (
        <div
          className="p-4 rounded-xl flex items-center gap-2 text-sm"
          style={{ background: "#fef2f2", border: "1px solid #fecaca", color: "#991b1b", fontFamily: "var(--ff-body)" }}
        >
          <AlertCircle size={16} /> {error}
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <div>
          <label className="block text-sm font-semibold mb-1.5" style={{ color: "var(--heading)", fontFamily: "var(--ff-body)" }}>
            Couple Name *
          </label>
          <input
            type="text"
            required
            value={form.couple_name}
            onChange={(e) => {
              const val = e.target.value;
              setForm((prev) => ({
                ...prev,
                couple_name: val,
                slug: isEdit ? prev.slug : slugify(val),
              }));
            }}
            placeholder="Paresh & Kinjal"
            className="w-full px-3.5 py-2.5 rounded-xl border text-sm"
            style={{ borderColor: "var(--line)", background: "var(--ivory)", fontFamily: "var(--ff-body)" }}
          />
        </div>

        <div>
          <label className="block text-sm font-semibold mb-1.5" style={{ color: "var(--heading)", fontFamily: "var(--ff-body)" }}>
            URL Slug *
          </label>
          <input
            type="text"
            required
            value={form.slug}
            onChange={(e) => setForm({ ...form, slug: e.target.value })}
            placeholder="paresh-and-kinjal"
            className="w-full px-3.5 py-2.5 rounded-xl border text-sm"
            style={{ borderColor: "var(--line)", background: "var(--ivory)", fontFamily: "var(--ff-body)" }}
          />
        </div>

        <div>
          <label className="block text-sm font-semibold mb-1.5" style={{ color: "var(--heading)", fontFamily: "var(--ff-body)" }}>
            Bride Name
          </label>
          <input
            type="text"
            value={form.bride_name}
            onChange={(e) => setForm({ ...form, bride_name: e.target.value })}
            className="w-full px-3.5 py-2.5 rounded-xl border text-sm"
            style={{ borderColor: "var(--line)", background: "var(--ivory)", fontFamily: "var(--ff-body)" }}
          />
        </div>

        <div>
          <label className="block text-sm font-semibold mb-1.5" style={{ color: "var(--heading)", fontFamily: "var(--ff-body)" }}>
            Groom Name
          </label>
          <input
            type="text"
            value={form.groom_name}
            onChange={(e) => setForm({ ...form, groom_name: e.target.value })}
            className="w-full px-3.5 py-2.5 rounded-xl border text-sm"
            style={{ borderColor: "var(--line)", background: "var(--ivory)", fontFamily: "var(--ff-body)" }}
          />
        </div>

        <div>
          <label className="block text-sm font-semibold mb-1.5" style={{ color: "var(--heading)", fontFamily: "var(--ff-body)" }}>
            Wedding Date
          </label>
          <input
            type="date"
            value={form.wedding_date}
            onChange={(e) => setForm({ ...form, wedding_date: e.target.value })}
            className="w-full px-3.5 py-2.5 rounded-xl border text-sm"
            style={{ borderColor: "var(--line)", background: "var(--ivory)", fontFamily: "var(--ff-body)" }}
          />
        </div>

        <div>
          <label className="block text-sm font-semibold mb-1.5" style={{ color: "var(--heading)", fontFamily: "var(--ff-body)" }}>
            Status
          </label>
          <select
            value={form.status}
            onChange={(e) => setForm({ ...form, status: e.target.value as WeddingFormValues["status"] })}
            className="w-full px-3.5 py-2.5 rounded-xl border text-sm"
            style={{ borderColor: "var(--line)", background: "var(--ivory)", fontFamily: "var(--ff-body)" }}
          >
            <option value="DRAFT">Draft</option>
            <option value="PUBLISHED">Published</option>
            <option value="ARCHIVED">Archived</option>
          </select>
        </div>

        <div>
          <label className="block text-sm font-semibold mb-1.5" style={{ color: "var(--heading)", fontFamily: "var(--ff-body)" }}>
            Location / City
          </label>
          <input
            type="text"
            value={form.location}
            onChange={(e) => setForm({ ...form, location: e.target.value })}
            placeholder="Udaipur, Rajasthan"
            className="w-full px-3.5 py-2.5 rounded-xl border text-sm"
            style={{ borderColor: "var(--line)", background: "var(--ivory)", fontFamily: "var(--ff-body)" }}
          />
        </div>

        <div>
          <label className="block text-sm font-semibold mb-1.5" style={{ color: "var(--heading)", fontFamily: "var(--ff-body)" }}>
            Venue
          </label>
          <input
            type="text"
            value={form.venue}
            onChange={(e) => setForm({ ...form, venue: e.target.value })}
            className="w-full px-3.5 py-2.5 rounded-xl border text-sm"
            style={{ borderColor: "var(--line)", background: "var(--ivory)", fontFamily: "var(--ff-body)" }}
          />
        </div>

        <div className="md:col-span-2">
          <label className="block text-sm font-semibold mb-1.5" style={{ color: "var(--heading)", fontFamily: "var(--ff-body)" }}>
            Cover Image URL
          </label>
          <input
            type="url"
            value={form.cover_image_url}
            onChange={(e) => setForm({ ...form, cover_image_url: e.target.value })}
            placeholder="https://..."
            className="w-full px-3.5 py-2.5 rounded-xl border text-sm"
            style={{ borderColor: "var(--line)", background: "var(--ivory)", fontFamily: "var(--ff-body)" }}
          />
        </div>

        <div className="md:col-span-2">
          <label className="block text-sm font-semibold mb-1.5" style={{ color: "var(--heading)", fontFamily: "var(--ff-body)" }}>
            Google Drive Folder ID or URL
          </label>
          <input
            type="text"
            value={form.drive_folder_id}
            onChange={(e) => setForm({ ...form, drive_folder_id: e.target.value })}
            placeholder="1UhvpKmximz4IVAb7F1VAwSktg5uW9D30"
            className="w-full px-3.5 py-2.5 rounded-xl border text-sm"
            style={{ borderColor: "var(--line)", background: "var(--ivory)", fontFamily: "var(--ff-body)" }}
          />
        </div>

        <div className="md:col-span-2">
          <label className="block text-sm font-semibold mb-1.5" style={{ color: "var(--heading)", fontFamily: "var(--ff-body)" }}>
            Short Description
          </label>
          <textarea
            rows={2}
            value={form.description}
            onChange={(e) => setForm({ ...form, description: e.target.value })}
            className="w-full px-3.5 py-2.5 rounded-xl border text-sm"
            style={{ borderColor: "var(--line)", background: "var(--ivory)", fontFamily: "var(--ff-body)" }}
          />
        </div>

        <div className="md:col-span-2">
          <label className="block text-sm font-semibold mb-1.5" style={{ color: "var(--heading)", fontFamily: "var(--ff-body)" }}>
            Wedding Story
          </label>
          <textarea
            rows={4}
            value={form.story}
            onChange={(e) => setForm({ ...form, story: e.target.value })}
            className="w-full px-3.5 py-2.5 rounded-xl border text-sm"
            style={{ borderColor: "var(--line)", background: "var(--ivory)", fontFamily: "var(--ff-body)" }}
          />
        </div>
      </div>

      <div className="flex flex-wrap gap-6 pt-2">
        {[
          { key: "private_gallery_enabled", label: "Enable Private Client Gallery" },
          { key: "downloads_enabled", label: "Allow Client Downloads" },
          { key: "featured", label: "Featured on Homepage" },
        ].map(({ key, label }) => (
          <label key={key} className="inline-flex items-center gap-2 text-sm cursor-pointer" style={{ fontFamily: "var(--ff-body)", color: "var(--heading)" }}>
            <input
              type="checkbox"
              checked={Boolean(form[key as keyof WeddingFormValues])}
              onChange={(e) => setForm({ ...form, [key]: e.target.checked })}
              className="h-4 w-4 accent-[#b4500a]"
            />
            {label}
          </label>
        ))}
      </div>

      <div className="flex justify-end gap-3 pt-4 border-t" style={{ borderColor: "var(--line)" }}>
        <button
          type="button"
          onClick={() => router.back()}
          className="px-5 py-2.5 rounded-full text-sm font-semibold border"
          style={{ borderColor: "var(--line)", color: "var(--heading)", background: "transparent", cursor: "pointer", fontFamily: "var(--ff-body)" }}
        >
          Cancel
        </button>
        <button
          type="submit"
          disabled={saving}
          className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full text-sm font-semibold text-white disabled:opacity-60"
          style={{ background: "var(--saffron-deep)", border: "none", cursor: "pointer", fontFamily: "var(--ff-body)" }}
        >
          <Save size={15} />
          {saving ? "Saving..." : isEdit ? "Save Changes" : "Create Wedding"}
        </button>
      </div>
    </form>
  );
}
