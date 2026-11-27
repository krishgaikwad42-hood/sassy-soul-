import type { Metadata } from "next";
import "./globals.css";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000"),
  title: {
    default: "Sassy Soul Creation PhotoFilms — Premium Wedding Photography & Cinematography",
    template: "%s | Sassy Soul Creation PhotoFilms",
  },
  description:
    "Premium wedding photography and cinematography. We tell your love story in light and colour. Serving couples across India.",
  keywords: [
    "wedding photographer",
    "wedding photography",
    "wedding cinematography",
    "Indian wedding photographer",
    "pre-wedding photography",
    "wedding films",
    "candid wedding photography",
    "Mumbai wedding photographer",
    "destination wedding photographer",
    "Sassy Soul Creation PhotoFilms",
  ],
  openGraph: {
    type: "website",
    siteName: "Sassy Soul Creation PhotoFilms",
    title: "Sassy Soul Creation PhotoFilms",
    description: "Premium wedding photography and cinematography across India.",
  },
  twitter: { card: "summary_large_image" },
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <a className="skip-link" href="#main">Skip to main content</a>
        <SiteHeader />
        <main id="main">{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
