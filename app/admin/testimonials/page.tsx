"use client";

import { useEffect, useState } from "react";
import { Plus, Trash2, Star } from "lucide-react";

interface Testimonial {
  id: string;
  couple_name: string;
  review: string;
  rating: number | null;
  published: boolean;
}

export default function AdminTestimonialsPage() {
  const [items, setItems] = useState<Testimonial[]>([]);
  const [coupleName, setCoupleName] = useState("");
  const [review, setReview] = useState("");
  const [rating, setRating] = useState(5);

  const load = async () => {
    const res = await fetch("/api/admin/testimonials");
    if (res.ok) {
      const data = await res.json();
      setItems(data.testimonials || []);
    }
  };

  useEffect(() => { load(); }, []);

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    const res = await fetch("/api/admin/testimonials", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ couple_name: coupleName, review, rating, published: true }),
    });
    if (res.ok) {
      setCoupleName(""); setReview(""); setRating(5);
      load();
    }
  };

  const handleDelete = async (id: string) => {
    await fetch(`/api/admin/testimonials/${id}`, { method: "DELETE" });
    load();
  };

  return (
    <div className="max-w-4xl space-y-6">
      <div>
        <h1 style={{ fontFamily: "var(--ff-display)", fontSize: "1.8rem", color: "var(--heading)", margin: "0 0 .25rem" }}>
          Testimonials
        </h1>
        <p style={{ color: "var(--muted)", fontFamily: "var(--ff-body)", margin: 0, fontSize: ".9rem" }}>
          Curate verified couple reviews
        </p>
      </div>

      <form onSubmit={handleCreate} className="admin-card space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <input
            required
            placeholder="Couple Name"
            value={coupleName}
            onChange={(e) => setCoupleName(e.target.value)}
            className="md:col-span-2 px-3.5 py-2 rounded-xl border text-sm"
            style={{ borderColor: "var(--line)", background: "var(--ivory)" }}
          />
          <select
            value={rating}
            onChange={(e) => setRating(Number(e.target.value))}
            className="px-3.5 py-2 rounded-xl border text-sm"
            style={{ borderColor: "var(--line)", background: "var(--ivory)" }}
          >
            {[5, 4, 3, 2, 1].map((r) => <option key={r} value={r}>{r} Stars</option>)}
          </select>
          <textarea
            required
            rows={3}
            placeholder="Client review..."
            value={review}
            onChange={(e) => setReview(e.target.value)}
            className="md:col-span-3 px-3.5 py-2 rounded-xl border text-sm"
            style={{ borderColor: "var(--line)", background: "var(--ivory)" }}
          />
        </div>
        <button
          type="submit"
          className="inline-flex items-center gap-2 px-5 py-2 rounded-full text-sm font-semibold text-white"
          style={{ background: "var(--saffron-deep)", border: "none", cursor: "pointer" }}
        >
          <Plus size={15} /> Add Testimonial
        </button>
      </form>

      <div className="space-y-3">
        {items.map((t) => (
          <div key={t.id} className="admin-card flex items-start justify-between gap-4">
            <div>
              <div className="flex items-center gap-2">
                <h3 style={{ fontFamily: "var(--ff-display)", fontSize: "1.15rem", color: "var(--heading)", margin: 0 }}>
                  {t.couple_name}
                </h3>
                <span className="inline-flex items-center gap-0.5 text-xs" style={{ color: "var(--gold)" }}>
                  <Star size={12} fill="currentColor" /> {t.rating || 5}
                </span>
              </div>
              <p className="mt-2 mb-0 text-sm" style={{ color: "var(--ink)", fontFamily: "var(--ff-body)" }}>
                &ldquo;{t.review}&rdquo;
              </p>
            </div>
            <button
              onClick={() => handleDelete(t.id)}
              className="p-2 rounded-lg text-red-600 hover:bg-red-50"
              style={{ border: "none", background: "transparent", cursor: "pointer" }}
            >
              <Trash2 size={15} />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
