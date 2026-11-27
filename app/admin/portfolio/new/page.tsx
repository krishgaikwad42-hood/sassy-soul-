"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, Save, AlertCircle } from "lucide-react";
import { slugify } from "@/lib/utils";

export default function NewPortfolioProjectPage() {
  const router = useRouter();
  const [form, setForm] = useState({
    title: "",
    slug: "",
    couple_name: "",
    category: "Weddings",
    event_date: "",
    location: "",
    description: "",
    cover_image_url: "",
    featured: false,
    published: true,
    sort_order: 0,
  });
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setError("");
    const res = await fetch("/api/admin/portfolio", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    });
    const data = await res.json();
    if (!res.ok) {
      setError(data.error || "Failed to create portfolio project");
      setSaving(false);
      return;
    }
    router.push("/admin/portfolio");
    router.refresh();
  };

  return (
    <div className="max-w-3xl">
      <Link href="/admin/portfolio" className="inline-flex items-center gap-1.5 text-sm mb-4" style={{ color: "var(--muted)", fontFamily: "var(--ff-body)" }}>
        <ArrowLeft size={15} /> Back to Portfolio
      </Link>
      <h1 style={{ fontFamily: "var(--ff-display)", fontSize: "1.8rem", color: "var(--heading)", margin: "0 0 1.5rem" }}>
        New Portfolio Project
      </h1>

      <form onSubmit={handleSubmit} className="admin-card space-y-5">
        {error && (
          <div className="p-3 rounded-xl flex items-center gap-2 text-sm" style={{ background: "#fef2f2", color: "#991b1b" }}>
            <AlertCircle size={16} /> {error}
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-semibold mb-1" style={{ color: "var(--heading)", fontFamily: "var(--ff-body)" }}>Title *</label>
            <input
              required
              value={form.title}
              onChange={(e) => setForm({ ...form, title: e.target.value, slug: slugify(e.target.value) })}
              className="w-full px-3.5 py-2.5 rounded-xl border text-sm"
              style={{ borderColor: "var(--line)", background: "var(--ivory)" }}
            />
          </div>
          <div>
            <label className="block text-sm font-semibold mb-1" style={{ color: "var(--heading)", fontFamily: "var(--ff-body)" }}>Slug *</label>
            <input
              required
              value={form.slug}
              onChange={(e) => setForm({ ...form, slug: e.target.value })}
              className="w-full px-3.5 py-2.5 rounded-xl border text-sm"
              style={{ borderColor: "var(--line)", background: "var(--ivory)" }}
            />
          </div>
          <div>
            <label className="block text-sm font-semibold mb-1" style={{ color: "var(--heading)", fontFamily: "var(--ff-body)" }}>Couple Name</label>
            <input
              value={form.couple_name}
              onChange={(e) => setForm({ ...form, couple_name: e.target.value })}
              className="w-full px-3.5 py-2.5 rounded-xl border text-sm"
              style={{ borderColor: "var(--line)", background: "var(--ivory)" }}
            />
          </div>
          <div>
            <label className="block text-sm font-semibold mb-1" style={{ color: "var(--heading)", fontFamily: "var(--ff-body)" }}>Category</label>
            <input
              value={form.category}
              onChange={(e) => setForm({ ...form, category: e.target.value })}
              placeholder="Weddings, Pre-Weddings, Haldi, Cinematic Films..."
              className="w-full px-3.5 py-2.5 rounded-xl border text-sm"
              style={{ borderColor: "var(--line)", background: "var(--ivory)" }}
            />
          </div>
          <div>
            <label className="block text-sm font-semibold mb-1" style={{ color: "var(--heading)", fontFamily: "var(--ff-body)" }}>Event Date</label>
            <input
              type="date"
              value={form.event_date}
              onChange={(e) => setForm({ ...form, event_date: e.target.value })}
              className="w-full px-3.5 py-2.5 rounded-xl border text-sm"
              style={{ borderColor: "var(--line)", background: "var(--ivory)" }}
            />
          </div>
          <div>
            <label className="block text-sm font-semibold mb-1" style={{ color: "var(--heading)", fontFamily: "var(--ff-body)" }}>Location</label>
            <input
              value={form.location}
              onChange={(e) => setForm({ ...form, location: e.target.value })}
              className="w-full px-3.5 py-2.5 rounded-xl border text-sm"
              style={{ borderColor: "var(--line)", background: "var(--ivory)" }}
            />
          </div>
          <div className="md:col-span-2">
            <label className="block text-sm font-semibold mb-1" style={{ color: "var(--heading)", fontFamily: "var(--ff-body)" }}>Cover Image URL</label>
            <input
              type="url"
              value={form.cover_image_url}
              onChange={(e) => setForm({ ...form, cover_image_url: e.target.value })}
              className="w-full px-3.5 py-2.5 rounded-xl border text-sm"
              style={{ borderColor: "var(--line)", background: "var(--ivory)" }}
            />
          </div>
          <div className="md:col-span-2">
            <label className="block text-sm font-semibold mb-1" style={{ color: "var(--heading)", fontFamily: "var(--ff-body)" }}>Description</label>
            <textarea
              rows={3}
              value={form.description}
              onChange={(e) => setForm({ ...form, description: e.target.value })}
              className="w-full px-3.5 py-2.5 rounded-xl border text-sm"
              style={{ borderColor: "var(--line)", background: "var(--ivory)" }}
            />
          </div>
        </div>

        <div className="flex gap-6">
          <label className="inline-flex items-center gap-2 text-sm" style={{ fontFamily: "var(--ff-body)" }}>
            <input type="checkbox" checked={form.published} onChange={(e) => setForm({ ...form, published: e.target.checked })} />
            Published
          </label>
          <label className="inline-flex items-center gap-2 text-sm" style={{ fontFamily: "var(--ff-body)" }}>
            <input type="checkbox" checked={form.featured} onChange={(e) => setForm({ ...form, featured: e.target.checked })} />
            Featured
          </label>
        </div>

        <button
          type="submit"
          disabled={saving}
          className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full text-sm font-semibold text-white"
          style={{ background: "var(--saffron-deep)", border: "none", cursor: "pointer" }}
        >
          <Save size={15} /> {saving ? "Saving..." : "Create Project"}
        </button>
      </form>
    </div>
  );
}
