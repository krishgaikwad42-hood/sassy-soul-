"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { OrnamentSVG } from "@/components/brand";
import { Send, CheckCircle, AlertCircle, Phone, Mail, Camera, MapPin } from "lucide-react";

const enquirySchema = z.object({
  name:         z.string().min(2, "Please enter your full name"),
  phone:        z.string().min(10, "Please enter a valid phone number"),
  email:        z.string().email("Please enter a valid email address"),
  event_type:   z.string().min(1, "Please select an event type"),
  event_date:   z.string().optional(),
  location:     z.string().optional(),
  events_count: z.string().optional(),
  budget_range: z.string().optional(),
  message:      z.string().optional(),
});

type EnquiryFormData = z.infer<typeof enquirySchema>;

const EVENT_TYPES = [
  "Wedding Photography",
  "Wedding Cinematography",
  "Complete Wedding Package",
  "Pre-Wedding Photography",
  "Engagement Photography",
  "Other",
];

const BUDGET_RANGES = [
  "Under ₹1 Lakh",
  "₹1 – 2 Lakhs",
  "₹2 – 3 Lakhs",
  "₹3 – 5 Lakhs",
  "₹5 Lakhs+",
  "Let&apos;s discuss",
];

export default function EnquirePage() {
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState("");

  const { register, handleSubmit, formState: { errors }, reset } = useForm<EnquiryFormData>({
    resolver: zodResolver(enquirySchema),
  });

  const onSubmit = async (data: EnquiryFormData) => {
    setStatus("loading");
    setErrorMessage("");
    try {
      const res = await fetch("/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (!res.ok) {
        const err = await res.json().catch(() => ({}));
        throw new Error(err.error || "Failed to submit enquiry");
      }
      setStatus("success");
      reset();
    } catch (err) {
      setStatus("error");
      setErrorMessage(err instanceof Error ? err.message : "Something went wrong. Please try again.");
    }
  };

  return (
    <>
      {/* Page hero */}
      <section style={{ background: "var(--ivory-2)", padding: "80px 0 60px", borderBottom: "1px solid var(--line)" }}>
        <div className="container mx-auto px-6 text-center">
          <span className="eyebrow">Enquire Now</span>
          <h1 style={{ fontFamily: "var(--ff-display)", fontSize: "clamp(2.4rem, 2rem + 3vw, 4rem)", color: "var(--heading)" }}>
            Let&apos;s talk about<br/>your wedding
          </h1>
          <OrnamentSVG className="mx-auto" />
          <p style={{ color: "var(--muted)", maxWidth: "480px", margin: "0 auto", fontFamily: "var(--ff-body)" }}>
            Fill in the form below and we&apos;ll get back to you within 24 hours.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container mx-auto px-6">
          <div className="grid lg:grid-cols-3 gap-12">
            {/* Contact info */}
            <div>
              <h2 style={{ fontFamily: "var(--ff-display)", fontSize: "1.6rem", color: "var(--heading)", marginBottom: "1.5rem" }}>
                Get in touch
              </h2>
              <div className="space-y-4">
                {[
                  { Icon: Phone,     label: "Phone",     value: "[PLACEHOLDER] +91 XXXXX XXXXX" },
                  { Icon: Mail,      label: "Email",     value: "[PLACEHOLDER] hello@example.com" },
                  { Icon: Camera,    label: "Instagram", value: "[PLACEHOLDER] @sassysoulcreation" },
                  { Icon: MapPin,    label: "Based in",  value: "[PLACEHOLDER] Mumbai, Maharashtra" },
                ].map(({ Icon, label, value }) => (
                  <div key={label} className="flex items-start gap-3">
                    <div
                      className="w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0"
                      style={{ background: "var(--ivory-3)" }}
                    >
                      <Icon size={18} style={{ color: "var(--saffron-deep)" }} />
                    </div>
                    <div>
                      <p className="m-0 text-xs font-bold tracking-widest uppercase" style={{ color: "var(--muted)", fontFamily: "var(--ff-body)" }}>
                        {label}
                      </p>
                      <p className="m-0" style={{ color: "var(--ink)", fontFamily: "var(--ff-body)" }}>{value}</p>
                    </div>
                  </div>
                ))}
              </div>

              <div
                className="mt-8 p-5 rounded-[14px]"
                style={{ background: "var(--ivory-2)", border: "1px solid var(--line)" }}
              >
                <p className="m-0 text-sm" style={{ color: "var(--muted)", fontFamily: "var(--ff-body)", lineHeight: 1.7 }}>
                  <strong style={{ color: "var(--heading)" }}>Response time:</strong> We typically respond within 24 hours. For urgent enquiries, WhatsApp is fastest.
                </p>
              </div>
            </div>

            {/* Form */}
            <div className="lg:col-span-2">
              {status === "success" ? (
                <div
                  className="p-10 rounded-[14px] text-center"
                  style={{ background: "var(--card)", border: "1px solid var(--line)", boxShadow: "var(--shadow-sm)" }}
                >
                  <CheckCircle size={48} style={{ color: "var(--emerald)", margin: "0 auto 1.2rem" }} />
                  <h2 style={{ fontFamily: "var(--ff-display)", fontSize: "1.8rem", color: "var(--heading)" }}>
                    Enquiry received!
                  </h2>
                  <p style={{ color: "var(--muted)", fontFamily: "var(--ff-body)" }}>
                    Thank you for reaching out. We&apos;ll get back to you within 24 hours.
                  </p>
                  <button
                    onClick={() => setStatus("idle")}
                    className="mt-6 px-6 py-3 rounded-full font-semibold transition-all hover:scale-105"
                    style={{ background: "var(--saffron-deep)", color: "#fff", border: "none", cursor: "pointer", fontFamily: "var(--ff-body)" }}
                  >
                    Submit Another Enquiry
                  </button>
                </div>
              ) : (
                <form
                  onSubmit={handleSubmit(onSubmit)}
                  noValidate
                  className="p-8 rounded-[14px]"
                  style={{ background: "var(--card)", border: "1px solid var(--line)", boxShadow: "var(--shadow-sm)" }}
                >
                  {status === "error" && (
                    <div
                      className="flex items-center gap-3 p-4 rounded-xl mb-6"
                      style={{ background: "#fee2e2", color: "#991b1b" }}
                    >
                      <AlertCircle size={18} />
                      <span style={{ fontFamily: "var(--ff-body)" }}>{errorMessage}</span>
                    </div>
                  )}

                  <div className="grid sm:grid-cols-2 gap-5">
                    {/* Name */}
                    <div>
                      <label className="block text-sm font-semibold mb-1.5" style={{ color: "var(--heading)", fontFamily: "var(--ff-body)" }} htmlFor="name">
                        Full Name *
                      </label>
                      <input
                        id="name"
                        type="text"
                        {...register("name")}
                        placeholder="Your name"
                        className="w-full px-4 py-3 rounded-xl border text-sm outline-none transition-colors"
                        style={{
                          borderColor: errors.name ? "#ef4444" : "var(--line)",
                          background: "var(--ivory)",
                          fontFamily: "var(--ff-body)",
                          color: "var(--ink)",
                        }}
                      />
                      {errors.name && <p className="mt-1 text-xs" style={{ color: "#ef4444", fontFamily: "var(--ff-body)" }}>{errors.name.message}</p>}
                    </div>

                    {/* Phone */}
                    <div>
                      <label className="block text-sm font-semibold mb-1.5" style={{ color: "var(--heading)", fontFamily: "var(--ff-body)" }} htmlFor="phone">
                        Phone Number *
                      </label>
                      <input
                        id="phone"
                        type="tel"
                        {...register("phone")}
                        placeholder="+91 XXXXX XXXXX"
                        className="w-full px-4 py-3 rounded-xl border text-sm outline-none"
                        style={{ borderColor: errors.phone ? "#ef4444" : "var(--line)", background: "var(--ivory)", fontFamily: "var(--ff-body)", color: "var(--ink)" }}
                      />
                      {errors.phone && <p className="mt-1 text-xs" style={{ color: "#ef4444", fontFamily: "var(--ff-body)" }}>{errors.phone.message}</p>}
                    </div>

                    {/* Email */}
                    <div>
                      <label className="block text-sm font-semibold mb-1.5" style={{ color: "var(--heading)", fontFamily: "var(--ff-body)" }} htmlFor="email">
                        Email Address *
                      </label>
                      <input
                        id="email"
                        type="email"
                        {...register("email")}
                        placeholder="you@example.com"
                        className="w-full px-4 py-3 rounded-xl border text-sm outline-none"
                        style={{ borderColor: errors.email ? "#ef4444" : "var(--line)", background: "var(--ivory)", fontFamily: "var(--ff-body)", color: "var(--ink)" }}
                      />
                      {errors.email && <p className="mt-1 text-xs" style={{ color: "#ef4444", fontFamily: "var(--ff-body)" }}>{errors.email.message}</p>}
                    </div>

                    {/* Event type */}
                    <div>
                      <label className="block text-sm font-semibold mb-1.5" style={{ color: "var(--heading)", fontFamily: "var(--ff-body)" }} htmlFor="event_type">
                        What are you looking for? *
                      </label>
                      <select
                        id="event_type"
                        {...register("event_type")}
                        className="w-full px-4 py-3 rounded-xl border text-sm outline-none"
                        style={{ borderColor: errors.event_type ? "#ef4444" : "var(--line)", background: "var(--ivory)", fontFamily: "var(--ff-body)", color: "var(--ink)" }}
                      >
                        <option value="">Select...</option>
                        {EVENT_TYPES.map(t => <option key={t} value={t}>{t}</option>)}
                      </select>
                      {errors.event_type && <p className="mt-1 text-xs" style={{ color: "#ef4444", fontFamily: "var(--ff-body)" }}>{errors.event_type.message}</p>}
                    </div>

                    {/* Date */}
                    <div>
                      <label className="block text-sm font-semibold mb-1.5" style={{ color: "var(--heading)", fontFamily: "var(--ff-body)" }} htmlFor="event_date">
                        Wedding / Event Date
                      </label>
                      <input
                        id="event_date"
                        type="date"
                        {...register("event_date")}
                        className="w-full px-4 py-3 rounded-xl border text-sm outline-none"
                        style={{ borderColor: "var(--line)", background: "var(--ivory)", fontFamily: "var(--ff-body)", color: "var(--ink)" }}
                      />
                    </div>

                    {/* Location */}
                    <div>
                      <label className="block text-sm font-semibold mb-1.5" style={{ color: "var(--heading)", fontFamily: "var(--ff-body)" }} htmlFor="location">
                        Wedding Location
                      </label>
                      <input
                        id="location"
                        type="text"
                        {...register("location")}
                        placeholder="City, Venue"
                        className="w-full px-4 py-3 rounded-xl border text-sm outline-none"
                        style={{ borderColor: "var(--line)", background: "var(--ivory)", fontFamily: "var(--ff-body)", color: "var(--ink)" }}
                      />
                    </div>

                    {/* Budget */}
                    <div>
                      <label className="block text-sm font-semibold mb-1.5" style={{ color: "var(--heading)", fontFamily: "var(--ff-body)" }} htmlFor="budget_range">
                        Budget Range
                      </label>
                      <select
                        id="budget_range"
                        {...register("budget_range")}
                        className="w-full px-4 py-3 rounded-xl border text-sm outline-none"
                        style={{ borderColor: "var(--line)", background: "var(--ivory)", fontFamily: "var(--ff-body)", color: "var(--ink)" }}
                      >
                        <option value="">Select...</option>
                        {BUDGET_RANGES.map(b => <option key={b} value={b}>{b}</option>)}
                      </select>
                    </div>

                    {/* Number of events */}
                    <div>
                      <label className="block text-sm font-semibold mb-1.5" style={{ color: "var(--heading)", fontFamily: "var(--ff-body)" }} htmlFor="events_count">
                        Number of Events
                      </label>
                      <select
                        id="events_count"
                        {...register("events_count")}
                        className="w-full px-4 py-3 rounded-xl border text-sm outline-none"
                        style={{ borderColor: "var(--line)", background: "var(--ivory)", fontFamily: "var(--ff-body)", color: "var(--ink)" }}
                      >
                        <option value="">Select...</option>
                        {["1 (Single event)", "2 events", "3 events", "4+ events (Full wedding)"].map(n => (
                          <option key={n} value={n}>{n}</option>
                        ))}
                      </select>
                    </div>

                    {/* Message */}
                    <div className="sm:col-span-2">
                      <label className="block text-sm font-semibold mb-1.5" style={{ color: "var(--heading)", fontFamily: "var(--ff-body)" }} htmlFor="message">
                        Tell us about your wedding
                      </label>
                      <textarea
                        id="message"
                        {...register("message")}
                        rows={4}
                        placeholder="Share your vision, special requirements, questions..."
                        className="w-full px-4 py-3 rounded-xl border text-sm outline-none resize-none"
                        style={{ borderColor: "var(--line)", background: "var(--ivory)", fontFamily: "var(--ff-body)", color: "var(--ink)" }}
                      />
                    </div>
                  </div>

                  <button
                    type="submit"
                    disabled={status === "loading"}
                    className="mt-6 w-full flex items-center justify-center gap-2 py-4 rounded-full font-semibold text-white transition-all hover:scale-[1.01] disabled:opacity-60 disabled:cursor-not-allowed"
                    style={{ background: "var(--saffron-deep)", boxShadow: "0 10px 24px -10px rgba(180,80,10,.7)", fontFamily: "var(--ff-body)", border: "none", cursor: "pointer" }}
                  >
                    {status === "loading" ? (
                      <>Sending...</>
                    ) : (
                      <><Send size={18} /> Send Enquiry</>
                    )}
                  </button>

                  <p className="mt-4 text-center text-sm" style={{ color: "var(--muted)", fontFamily: "var(--ff-body)" }}>
                    We respond within 24 hours. Your details are kept private.
                  </p>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
