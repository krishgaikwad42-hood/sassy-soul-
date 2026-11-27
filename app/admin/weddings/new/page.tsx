import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { WeddingForm } from "@/components/admin/WeddingForm";

export const metadata: Metadata = { title: "New Wedding — Admin" };

export default function NewWeddingPage() {
  return (
    <div className="max-w-4xl">
      <Link
        href="/admin/weddings"
        className="inline-flex items-center gap-1.5 text-sm mb-4"
        style={{ color: "var(--muted)", fontFamily: "var(--ff-body)" }}
      >
        <ArrowLeft size={15} /> Back to Weddings
      </Link>
      <h1 style={{ fontFamily: "var(--ff-display)", fontSize: "1.8rem", color: "var(--heading)", margin: "0 0 1.5rem" }}>
        Create Wedding Project
      </h1>
      <WeddingForm />
    </div>
  );
}
