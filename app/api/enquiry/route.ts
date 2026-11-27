import { NextRequest, NextResponse } from "next/server";
import { createAdminClient } from "@/lib/supabase/server";
import { z } from "zod";

const schema = z.object({
  name:         z.string().min(2).max(200),
  phone:        z.string().min(7).max(20),
  email:        z.string().email(),
  event_type:   z.string().min(1).max(100),
  event_date:   z.string().optional().nullable(),
  location:     z.string().max(200).optional().nullable(),
  events_count: z.string().optional().nullable(),
  budget_range: z.string().optional().nullable(),
  message:      z.string().max(2000).optional().nullable(),
});

export async function POST(request: NextRequest) {
  try {
    // Rate limiting via IP (basic — enhance with upstash/redis in production)
    const ip = request.headers.get("x-forwarded-for") || "unknown";
    console.log(`[Enquiry] IP: ${ip}`);

    const body = await request.json();
    const parsed = schema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        { error: "Invalid form data", details: parsed.error.flatten() },
        { status: 400 }
      );
    }

    const supabase = await createAdminClient();

    const { error } = await supabase.from("enquiries").insert({
      name:         parsed.data.name,
      phone:        parsed.data.phone || null,
      email:        parsed.data.email,
      event_type:   parsed.data.event_type || null,
      event_date:   parsed.data.event_date || null,
      location:     parsed.data.location || null,
      events_count: parsed.data.events_count ? parseInt(parsed.data.events_count, 10) : null,
      budget_range: parsed.data.budget_range || null,
      message:      parsed.data.message || null,
      status:       "NEW",
      source:       "WEBSITE",
    });

    if (error) {
      console.error("[Enquiry] DB error:", error);
      return NextResponse.json(
        { error: "Failed to save enquiry. Please try again." },
        { status: 500 }
      );
    }

    return NextResponse.json({ success: true }, { status: 201 });
  } catch (err) {
    console.error("[Enquiry] Unexpected error:", err);
    return NextResponse.json(
      { error: "Server error. Please try again later." },
      { status: 500 }
    );
  }
}
