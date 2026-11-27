"use client";

import { useEffect, useState } from "react";
import { Save, CheckCircle } from "lucide-react";

const SETTING_FIELDS = [
  { key: "brand_name", label: "Brand Name" },
  { key: "tagline", label: "Tagline" },
  { key: "phone", label: "Phone Number" },
  { key: "whatsapp", label: "WhatsApp Number" },
  { key: "email", label: "Studio Email" },
  { key: "instagram", label: "Instagram Handle" },
  { key: "location", label: "Studio City / Address" },
  { key: "service_areas", label: "Service Areas" },
  { key: "hero_media_url", label: "Hero Media URL (Image or Video)" },
];

export default function AdminSettingsPage() {
  const [values, setValues] = useState<Record<string, string>>({});
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    fetch("/api/admin/settings")
      .then((r) => r.json())
      .then((d) => {
        if (d.settings) {
          const normalized: Record<string, string> = {};
          for (const [k, v] of Object.entries(d.settings)) {
            normalized[k] = typeof v === "string" ? v : v ? JSON.stringify(v) : "";
          }
          setValues(normalized);
        }
      })
      .catch(() => {});
  }, []);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setSaved(false);
    const res = await fetch("/api/admin/settings", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(values),
    });
    setSaving(false);
    if (res.ok) setSaved(true);
  };

  return (
    <div className="max-w-3xl space-y-6">
      <div>
        <h1 style={{ fontFamily: "var(--ff-display)", fontSize: "1.8rem", color: "var(--heading)", margin: "0 0 .25rem" }}>
          Website Settings
        </h1>
        <p style={{ color: "var(--muted)", fontFamily: "var(--ff-body)", margin: 0, fontSize: ".9rem" }}>
          Update studio contact details, tagline, and hero configuration
        </p>
      </div>

      <form onSubmit={handleSave} className="admin-card space-y-4">
        {saved && (
          <div className="p-3 rounded-xl flex items-center gap-2 text-sm" style={{ background: "#f0fdf4", color: "#15803d" }}>
            <CheckCircle size={16} /> Settings saved successfully.
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {SETTING_FIELDS.map(({ key, label }) => (
            <div key={key} className={key === "hero_media_url" || key === "service_areas" ? "md:col-span-2" : ""}>
              <label className="block text-sm font-semibold mb-1" style={{ color: "var(--heading)", fontFamily: "var(--ff-body)" }}>
                {label}
              </label>
              <input
                type="text"
                value={values[key] || ""}
                onChange={(e) => setValues({ ...values, [key]: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-xl border text-sm"
                style={{ borderColor: "var(--line)", background: "var(--ivory)", fontFamily: "var(--ff-body)" }}
              />
            </div>
          ))}
        </div>

        <button
          type="submit"
          disabled={saving}
          className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full text-sm font-semibold text-white disabled:opacity-60"
          style={{ background: "var(--saffron-deep)", border: "none", cursor: "pointer" }}
        >
          <Save size={15} /> {saving ? "Saving..." : "Save Settings"}
        </button>
      </form>
    </div>
  );
}
