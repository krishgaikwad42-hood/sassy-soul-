"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { createClient } from "@/lib/supabase/client";
import { useRouter, useSearchParams } from "next/navigation";
import { ToranStrip, RangoliSVG } from "@/components/brand";
import { Eye, EyeOff, AlertCircle } from "lucide-react";
import { Suspense } from "react";

const loginSchema = z.object({
  email:    z.string().email("Invalid email address"),
  password: z.string().min(6, "Password must be at least 6 characters"),
});
type LoginForm = z.infer<typeof loginSchema>;

function LoginContent() {
  const router       = useRouter();
  const searchParams = useSearchParams();
  const redirect     = searchParams.get("redirect") || "/admin";
  const errorParam   = searchParams.get("error");

  const [showPass, setShowPass] = useState(false);
  const [authError, setAuthError] = useState(errorParam === "unauthorized" ? "You don't have admin access." : "");
  const [loading, setLoading] = useState(false);

  const { register, handleSubmit, formState: { errors } } = useForm<LoginForm>({
    resolver: zodResolver(loginSchema),
  });

  const onSubmit = async (data: LoginForm) => {
    setLoading(true);
    setAuthError("");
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
  };

  return (
    <div
      className="min-h-screen flex flex-col items-center justify-center p-6"
      style={{ background: "var(--ivory)" }}
    >
      <div className="w-full max-w-sm">
        {/* Brand */}
        <div className="text-center mb-8">
          <RangoliSVG
            className="w-16 h-16 mx-auto mb-4"
            style={{
              ["--r1" as string]: "var(--saffron)", ["--r2" as string]: "var(--magenta)",
              ["--r3" as string]: "var(--gold)",    ["--r4" as string]: "var(--emerald)",
            } as React.CSSProperties}
          />
          <h1 style={{ fontFamily: "var(--ff-display)", fontSize: "1.5rem", color: "var(--magenta-deep)", margin: "0 0 .3rem" }}>
            Sassy Soul Creation PhotoFilms
          </h1>
          <p style={{ color: "var(--muted)", fontFamily: "var(--ff-body)", fontSize: ".9rem", margin: 0 }}>
            Admin Panel
          </p>
        </div>

        {/* Form */}
        <form
          onSubmit={handleSubmit(onSubmit)}
          className="rounded-[14px] p-7"
          style={{ background: "var(--card)", border: "1px solid var(--line)", boxShadow: "var(--shadow-md)" }}
        >
          <h2 style={{ fontFamily: "var(--ff-display)", fontSize: "1.3rem", color: "var(--heading)", marginBottom: "1.5rem" }}>
            Sign in to Admin
          </h2>

          {authError && (
            <div
              className="flex items-center gap-2 p-3 rounded-xl mb-4 text-sm"
              style={{ background: "#fee2e2", color: "#991b1b", fontFamily: "var(--ff-body)" }}
            >
              <AlertCircle size={16} />
              {authError}
            </div>
          )}

          <div className="space-y-4">
            <div>
              <label className="block text-sm font-semibold mb-1.5" style={{ color: "var(--heading)", fontFamily: "var(--ff-body)" }} htmlFor="email">
                Email Address
              </label>
              <input
                id="email"
                type="email"
                {...register("email")}
                placeholder="admin@example.com"
                autoComplete="email"
                className="w-full px-4 py-3 rounded-xl border text-sm outline-none"
                style={{ borderColor: errors.email ? "#ef4444" : "var(--line)", background: "var(--ivory)", fontFamily: "var(--ff-body)", color: "var(--ink)" }}
              />
              {errors.email && <p className="mt-1 text-xs" style={{ color: "#ef4444", fontFamily: "var(--ff-body)" }}>{errors.email.message}</p>}
            </div>

            <div>
              <label className="block text-sm font-semibold mb-1.5" style={{ color: "var(--heading)", fontFamily: "var(--ff-body)" }} htmlFor="password">
                Password
              </label>
              <div className="relative">
                <input
                  id="password"
                  type={showPass ? "text" : "password"}
                  {...register("password")}
                  placeholder="••••••••"
                  autoComplete="current-password"
                  className="w-full px-4 py-3 pr-12 rounded-xl border text-sm outline-none"
                  style={{ borderColor: errors.password ? "#ef4444" : "var(--line)", background: "var(--ivory)", fontFamily: "var(--ff-body)", color: "var(--ink)" }}
                />
                <button
                  type="button"
                  onClick={() => setShowPass(!showPass)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 p-1"
                  aria-label={showPass ? "Hide password" : "Show password"}
                >
                  {showPass ? <EyeOff size={16} style={{ color: "var(--muted)" }} /> : <Eye size={16} style={{ color: "var(--muted)" }} />}
                </button>
              </div>
              {errors.password && <p className="mt-1 text-xs" style={{ color: "#ef4444", fontFamily: "var(--ff-body)" }}>{errors.password.message}</p>}
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="mt-6 w-full py-3 rounded-full font-semibold text-white transition-all hover:scale-[1.01] disabled:opacity-60"
            style={{ background: "var(--magenta-deep)", border: "none", cursor: "pointer", fontFamily: "var(--ff-body)" }}
          >
            {loading ? "Signing in..." : "Sign In"}
          </button>
        </form>

        <p className="text-center text-xs mt-6" style={{ color: "var(--muted)", fontFamily: "var(--ff-body)" }}>
          Not an admin?{" "}
          <a href="/client/login" style={{ color: "var(--magenta)" }}>Client gallery login →</a>
        </p>
      </div>
      <div className="mt-8 w-full max-w-xs">
        <ToranStrip small />
      </div>
    </div>
  );
}

export default function AdminLoginPage() {
  return (
    <Suspense>
      <LoginContent />
    </Suspense>
  );
}
