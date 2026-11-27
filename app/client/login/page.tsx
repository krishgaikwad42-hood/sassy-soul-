"use client";

import { useState, Suspense } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { createClient } from "@/lib/supabase/client";
import { useRouter, useSearchParams } from "next/navigation";
import { RangoliSVG } from "@/components/brand";
import { Eye, EyeOff, AlertCircle, Lock } from "lucide-react";
import Link from "next/link";

const loginSchema = z.object({
  email: z.string().email("Invalid email address"),
  password: z.string().min(6, "Password must be at least 6 characters"),
});
type LoginForm = z.infer<typeof loginSchema>;

function ClientLoginContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const redirect = searchParams.get("redirect") || "/my-gallery";
  const errorParam = searchParams.get("error");

  const [showPass, setShowPass] = useState(false);
  const [authError, setAuthError] = useState(
    errorParam === "unauthorized" ? "Please sign in with your client gallery account." : ""
  );
  const [loading, setLoading] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginForm>({
    resolver: zodResolver(loginSchema),
  });

  const onSubmit = async (data: LoginForm) => {
    setLoading(true);
    setAuthError("");
    try {
      const supabase = createClient();
      const { error } = await supabase.auth.signInWithPassword({
        email: data.email,
        password: data.password,
      });
      if (error) {
        setAuthError(error.message || "Invalid credentials");
        setLoading(false);
      } else {
        router.push(redirect);
        router.refresh();
      }
    } catch {
      setAuthError("Unable to connect to authentication service. Ensure Supabase is configured.");
      setLoading(false);
    }
  };

  return (
    <div
      className="min-h-[80vh] flex flex-col items-center justify-center p-6"
      style={{ background: "var(--ivory)" }}
    >
      <div className="w-full max-w-sm">
        <div className="text-center mb-8">
          <RangoliSVG
            className="w-16 h-16 mx-auto mb-4"
            style={{
              ["--r1" as string]: "var(--saffron)",
              ["--r2" as string]: "var(--magenta)",
              ["--r3" as string]: "var(--gold)",
              ["--r4" as string]: "var(--emerald)",
            } as React.CSSProperties}
          />
          <span className="eyebrow">Private Collection</span>
          <h1
            style={{
              fontFamily: "var(--ff-display)",
              fontSize: "1.9rem",
              color: "var(--heading)",
              margin: "0 0 .35rem",
            }}
          >
            Client Gallery Access
          </h1>
          <p style={{ color: "var(--muted)", fontFamily: "var(--ff-body)", fontSize: "0.9rem", margin: 0 }}>
            Sassy Soul Creation PhotoFilms
          </p>
        </div>

        <div
          className="rounded-2xl border p-7"
          style={{ background: "var(--card)", borderColor: "var(--line)", boxShadow: "var(--shadow-sm)" }}
        >
          {authError && (
            <div
              className="mb-5 p-3.5 rounded-xl flex items-start gap-2.5 text-sm"
              style={{ background: "#fef2f2", border: "1px solid #fecaca", color: "#991b1b", fontFamily: "var(--ff-body)" }}
            >
              <AlertCircle size={16} className="shrink-0 mt-0.5" />
              <span>{authError}</span>
            </div>
          )}

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            <div>
              <label
                htmlFor="client-email"
                className="block text-sm font-semibold mb-1.5"
                style={{ color: "var(--heading)", fontFamily: "var(--ff-body)" }}
              >
                Email Address
              </label>
              <input
                id="client-email"
                type="email"
                {...register("email")}
                placeholder="couple@example.com"
                className="w-full px-4 py-2.5 rounded-xl border text-sm outline-none"
                style={{
                  borderColor: errors.email ? "#ef4444" : "var(--line)",
                  background: "var(--ivory)",
                  fontFamily: "var(--ff-body)",
                  color: "var(--ink)",
                }}
              />
              {errors.email && (
                <p className="mt-1 text-xs" style={{ color: "#ef4444", fontFamily: "var(--ff-body)" }}>
                  {errors.email.message}
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor="client-password"
                className="block text-sm font-semibold mb-1.5"
                style={{ color: "var(--heading)", fontFamily: "var(--ff-body)" }}
              >
                Password
              </label>
              <div className="relative">
                <input
                  id="client-password"
                  type={showPass ? "text" : "password"}
                  {...register("password")}
                  placeholder="••••••••"
                  className="w-full px-4 py-2.5 pr-10 rounded-xl border text-sm outline-none"
                  style={{
                    borderColor: errors.password ? "#ef4444" : "var(--line)",
                    background: "var(--ivory)",
                    fontFamily: "var(--ff-body)",
                    color: "var(--ink)",
                  }}
                />
                <button
                  type="button"
                  onClick={() => setShowPass(!showPass)}
                  aria-label="Toggle password visibility"
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500"
                  style={{ background: "none", border: "none", cursor: "pointer" }}
                >
                  {showPass ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
              {errors.password && (
                <p className="mt-1 text-xs" style={{ color: "#ef4444", fontFamily: "var(--ff-body)" }}>
                  {errors.password.message}
                </p>
              )}
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full flex items-center justify-center gap-2 py-3 rounded-full font-semibold text-white transition-all hover:scale-[1.01] disabled:opacity-60"
              style={{
                background: "var(--magenta-deep)",
                border: "none",
                cursor: "pointer",
                fontFamily: "var(--ff-body)",
              }}
            >
              <Lock size={15} />
              {loading ? "Signing in..." : "Access Private Gallery"}
            </button>
          </form>
        </div>

        <p className="mt-6 text-center text-xs" style={{ color: "var(--muted)", fontFamily: "var(--ff-body)" }}>
          Need your gallery credentials?{" "}
          <Link href="/contact" className="underline" style={{ color: "var(--saffron-deep)" }}>
            Contact our studio
          </Link>
        </p>
      </div>
    </div>
  );
}

export default function ClientLoginPage() {
  return (
    <Suspense fallback={<div className="min-h-[80vh]" style={{ background: "var(--ivory)" }} />}>
      <ClientLoginContent />
    </Suspense>
  );
}
