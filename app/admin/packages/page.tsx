"use client";

import { useEffect, useState } from "react";
import { Plus, Trash2 } from "lucide-react";

interface Pkg {
  id: string;
  name: string;
  price_label: string | null;
  description: string | null;
  features: string[];
  featured: boolean;
  published: boolean;
}

export default function AdminPackagesPage() {
  const [packages, setPackages] = useState<Pkg[]>([]);
  const [loading, setLoading] = useState(true);
  const [name, setName] = useState("");
  const [priceLabel, setPriceLabel] = useState("");
  const [description, setDescription] = useState("");
  const [featuresText, setFeaturesText] = useState("");
  const [featured, setFeatured] = useState(false);

  const load = async () => {
    setLoading(true);
    const res = await fetch("/api/admin/packages");
    if (res.ok) {
      const data = await res.json();
      setPackages(data.packages || []);
    }
    setLoading(false);
  };

  useEffect(() => { load(); }, []);

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    const features = featuresText.split("\n").map((s) => s.trim()).filter(Boolean);
    const res = await fetch("/api/admin/packages", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, price_label: priceLabel, description, features, featured, published: true }),
    });
    if (res.ok) {
      setName(""); setPriceLabel(""); setDescription(""); setFeaturesText(""); setFeatured(false);
      load();
    }
  };

  const handleDelete = async (id: string) => {
    await fetch(`/api/admin/packages/${id}`, { method: "DELETE" });
    load();
  };

  return (
    <div className="max-w-5xl space-y-6">
      <div>
        <h1 style={{ fontFamily: "var(--ff-display)", fontSize: "1.8rem", color: "var(--heading)", margin: "0 0 .25rem" }}>
          Packages
        </h1>
        <p style={{ color: "var(--muted)", fontFamily: "var(--ff-body)", margin: 0, fontSize: ".9rem" }}>
          Manage photography and cinematography packages
        </p>
      </div>

      <form onSubmit={handleCreate} className="admin-card space-y-4">
        <h2 style={{ fontFamily: "var(--ff-display)", fontSize: "1.2rem", color: "var(--heading)", margin: 0 }}>
          Add New Package
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <input
            required
            placeholder="Package Name (e.g. Complete Wedding)"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="px-3.5 py-2 rounded-xl border text-sm"
            style={{ borderColor: "var(--line)", background: "var(--ivory)" }}
          />
          <input
            placeholder="Price Label (e.g. Starting ₹1,50,000)"
            value={priceLabel}
            onChange={(e) => setPriceLabel(e.target.value)}
            className="px-3.5 py-2 rounded-xl border text-sm"
            style={{ borderColor: "var(--line)", background: "var(--ivory)" }}
          />
          <textarea
            rows={2}
            placeholder="Short description"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            className="md:col-span-2 px-3.5 py-2 rounded-xl border text-sm"
            style={{ borderColor: "var(--line)", background: "var(--ivory)" }}
          />
          <textarea
            rows={3}
            placeholder="Features (one per line)"
            value={featuresText}
            onChange={(e) => setFeaturesText(e.target.value)}
            className="md:col-span-2 px-3.5 py-2 rounded-xl border text-sm"
            style={{ borderColor: "var(--line)", background: "var(--ivory)" }}
          />
        </div>
        <div className="flex items-center justify-between">
          <label className="inline-flex items-center gap-2 text-sm" style={{ fontFamily: "var(--ff-body)" }}>
            <input type="checkbox" checked={featured} onChange={(e) => setFeatured(e.target.checked)} />
            Highlight as Popular
          </label>
          <button
            type="submit"
            className="inline-flex items-center gap-2 px-5 py-2 rounded-full text-sm font-semibold text-white"
            style={{ background: "var(--saffron-deep)", border: "none", cursor: "pointer" }}
          >
            <Plus size={15} /> Add Package
          </button>
        </div>
      </form>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {loading ? (
          <p className="text-sm" style={{ color: "var(--muted)" }}>Loading packages...</p>
        ) : packages.map((pkg) => (
          <div key={pkg.id} className="admin-card flex flex-col justify-between">
            <div>
              <div className="flex items-start justify-between gap-2">
                <div>
                  <h3 style={{ fontFamily: "var(--ff-display)", fontSize: "1.25rem", color: "var(--heading)", margin: 0 }}>{pkg.name}</h3>
                  <p className="text-sm font-semibold m-0 mt-1" style={{ color: "var(--saffron-deep)" }}>{pkg.price_label || "Custom pricing"}</p>
                </div>
                <button
                  onClick={() => handleDelete(pkg.id)}
                  className="p-2 rounded-lg text-red-600 hover:bg-red-50"
                  style={{ border: "none", background: "transparent", cursor: "pointer" }}
                  title="Delete package"
                >
                  <Trash2 size={15} />
                </button>
              </div>
              {pkg.description && <p className="text-sm mt-2" style={{ color: "var(--muted)" }}>{pkg.description}</p>}
            </div>
            {Array.isArray(pkg.features) && pkg.features.length > 0 && (
              <ul className="mt-3 space-y-1 text-xs pl-4" style={{ color: "var(--ink)" }}>
                {pkg.features.map((f, i) => <li key={i}>{f}</li>)}
              </ul>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
