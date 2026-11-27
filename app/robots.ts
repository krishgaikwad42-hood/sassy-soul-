import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://sassysoulcreation.com";
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/admin", "/my-gallery", "/api", "/client"],
      },
    ],
    sitemap: `${baseUrl}/sitemap.xml`,
  };
}
