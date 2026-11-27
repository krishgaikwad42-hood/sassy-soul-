import type { Metadata } from "next";
import Link from "next/link";
import { OrnamentSVG } from "@/components/brand";
import { Phone, Mail, Camera, MapPin, MessageCircle, ArrowRight } from "lucide-react";

export const metadata: Metadata = {
  title: "Contact",
  description: "Contact Sassy Soul Creation PhotoFilms for wedding photography and cinematography bookings.",
};

export default function ContactPage() {
  return (
    <>
      <section style={{ background: "var(--ivory-2)", padding: "80px 0 60px", borderBottom: "1px solid var(--line)" }}>
        <div className="container mx-auto px-6 text-center">
          <span className="eyebrow">Contact Us</span>
          <h1 style={{ fontFamily: "var(--ff-display)", fontSize: "clamp(2.4rem, 2rem + 3vw, 4rem)", color: "var(--heading)" }}>
            We&apos;d Love to Hear<br />Your Story
          </h1>
          <OrnamentSVG className="mx-auto" />
          <p style={{ color: "var(--muted)", maxWidth: "500px", margin: "0 auto", fontFamily: "var(--ff-body)" }}>
            Reach out via phone, WhatsApp, email, or submit a detailed wedding enquiry.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container mx-auto px-6 max-w-5xl">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div
              className="rounded-[14px] p-8 border"
              style={{ background: "var(--card)", borderColor: "var(--line)", boxShadow: "var(--shadow-sm)" }}
            >
              <h2 style={{ fontFamily: "var(--ff-display)", fontSize: "1.6rem", color: "var(--heading)", marginBottom: "1.5rem" }}>
                Studio Details
              </h2>
              <div className="space-y-5">
                {[
                  { Icon: Phone, label: "Phone", value: "[PLACEHOLDER] +91 XXXXX XXXXX" },
                  { Icon: MessageCircle, label: "WhatsApp", value: "[PLACEHOLDER] +91 XXXXX XXXXX" },
                  { Icon: Mail, label: "Email", value: "[PLACEHOLDER] hello@example.com" },
                  { Icon: Camera, label: "Instagram", value: "[PLACEHOLDER] @sassysoulcreation" },
                  { Icon: MapPin, label: "Studio Location", value: "[PLACEHOLDER] Mumbai, Maharashtra" },
                ].map(({ Icon, label, value }) => (
                  <div key={label} className="flex items-start gap-4">
                    <div
                      className="w-10 h-10 rounded-full flex items-center justify-center shrink-0"
                      style={{ background: "var(--ivory-2)", border: "1px solid var(--line)" }}
                    >
                      <Icon size={18} style={{ color: "var(--saffron-deep)" }} />
                    </div>
                    <div>
                      <p className="m-0 text-xs font-bold uppercase tracking-widest" style={{ color: "var(--muted)", fontFamily: "var(--ff-body)" }}>
                        {label}
                      </p>
                      <p className="m-0 text-base" style={{ color: "var(--ink)", fontFamily: "var(--ff-body)" }}>
                        {value}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div
              className="rounded-[14px] p-8 border flex flex-col justify-between"
              style={{ background: "var(--ivory-2)", borderColor: "var(--line)" }}
            >
              <div>
                <span className="eyebrow">Book Your Dates</span>
                <h2 style={{ fontFamily: "var(--ff-display)", fontSize: "1.8rem", color: "var(--heading)", marginBottom: "1rem" }}>
                  Send a Wedding Enquiry
                </h2>
                <p style={{ color: "var(--muted)", fontFamily: "var(--ff-body)", lineHeight: 1.7 }}>
                  Share your wedding dates, venues, and number of events so we can check team availability and prepare a tailored proposal for you.
                </p>
                <div className="mt-6 p-4 rounded-xl border" style={{ background: "var(--ivory)", borderColor: "var(--line)" }}>
                  <p className="m-0 text-sm" style={{ color: "var(--ink)", fontFamily: "var(--ff-body)" }}>
                    <strong>Available Pan-India &amp; Destination Weddings:</strong> Mumbai, Pune, Udaipur, Jaipur, Goa, Delhi, and international venues.
                  </p>
                </div>
              </div>

              <div className="mt-8 flex flex-wrap gap-3">
                <Link
                  href="/enquire"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-sm font-semibold text-white"
                  style={{ background: "var(--saffron-deep)", fontFamily: "var(--ff-body)" }}
                >
                  Open Enquiry Form <ArrowRight size={16} />
                </Link>
                <Link
                  href="/client/login"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-sm font-semibold border-2"
                  style={{ borderColor: "var(--magenta-deep)", color: "var(--magenta-deep)", fontFamily: "var(--ff-body)" }}
                >
                  Client Gallery Login
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
