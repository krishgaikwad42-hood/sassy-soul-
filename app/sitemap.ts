import type { MetadataRoute } from "next";
import { createClient } from "@/lib/supabase/server";
import { isSupabaseConfigured } from "@/lib/supabase/config";

export const dynamic = "force-dynamic";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://sassysoulcreation.com";

  const staticRoutes: MetadataRoute.Sitemap = [
    { url: baseUrl, lastModified: new Date(), changeFrequency: "weekly", priority: 1 },
    { url: `${baseUrl}/about`, lastModified: new Date(), changeFrequency: "monthly", priority: 0.8 },
    { url: `${baseUrl}/services`, lastModified: new Date(), changeFrequency: "monthly", priority: 0.8 },
    { url: `${baseUrl}/portfolio`, lastModified: new Date(), changeFrequency: "weekly", priority: 0.9 },
    { url: `${baseUrl}/weddings`, lastModified: new Date(), changeFrequency: "weekly", priority: 0.9 },
    { url: `${baseUrl}/packages`, lastModified: new Date(), changeFrequency: "monthly", priority: 0.8 },
    { url: `${baseUrl}/contact`, lastModified: new Date(), changeFrequency: "monthly", priority: 0.7 },
    { url: `${baseUrl}/enquire`, lastModified: new Date(), changeFrequency: "monthly", priority: 0.8 },
  ];

  if (!isSupabaseConfigured()) {
    return staticRoutes;
  }

  try {
    const supabase = await createClient();
    const [{ data: portfolio }, { data: weddings }] = await Promise.all([
      supabase.from("portfolio_projects").select("slug,updated_at").eq("published", true),
      supabase.from("weddings").select("slug,updated_at").eq("status", "PUBLISHED"),
    ]);

    const dynamicRoutes: MetadataRoute.Sitemap = [
      ...(portfolio || []).map((p) => ({
        url: `${baseUrl}/portfolio/${p.slug}`,
        lastModified: new Date(p.updated_at),
        changeFrequency: "monthly" as const,
        priority: 0.7,
      })),
      ...(weddings || []).map((w) => ({
        url: `${baseUrl}/weddings/${w.slug}`,
        lastModified: new Date(w.updated_at),
        changeFrequency: "monthly" as const,
        priority: 0.7,
      })),
    ];

    return [...staticRoutes, ...dynamicRoutes];
  } catch {
    return staticRoutes;
  }
}
