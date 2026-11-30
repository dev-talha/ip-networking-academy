"use client";

import { useState } from "react";
import { signIn } from "next-auth/react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { useLanguage } from "@/components/LanguageProvider";
import { Lock, Mail, ArrowRight } from "lucide-react";

export default function LoginPage() {
  const { lang } = useLanguage();
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    const res = await signIn("credentials", {
      email,
      password,
      redirect: false,
    });
    setLoading(false);
    if (res?.error) {
      setError(
        lang === "bn"
          ? "ইমেইল অথবা পাসওয়ার্ড সঠিক নয়।"
          : "Invalid email or password."
      );
      return;
    }
    router.push("/dashboard");
    router.refresh();
  };

  return (
    <div className="mx-auto flex min-h-[calc(100vh-70px)] max-w-md items-center px-4 py-12">
      <div className="w-full rounded-2xl border border-slate-200 bg-white shadow-sm p-8 shadow-2xl">
        <h1 className="text-2xl font-bold text-slate-900 mb-1">
          {lang === "bn" ? "অ্যাকাউন্টে লগইন করুন" : "Sign in to Academy"}
        </h1>
        <p className="text-sm text-slate-600 mb-6">
          {lang === "bn"
            ? "আপনার শেখার যাত্রা এবং XP প্রগ্রেস চালিয়ে যান"
            : "Continue your networking quest and XP progress"}
        </p>

        {error && (
          <div className="mb-4 rounded-lg border border-rose-500/40 bg-rose-500/10 px-3 py-2 text-xs text-rose-700">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-medium text-slate-700 mb-1.5">
              {lang === "bn" ? "ইমেইল অ্যাড্রেস" : "Email Address"}
            </label>
            <div className="relative">
              <Mail className="absolute left-3 top-2.5 h-4 w-4 text-slate-500" />
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="student@example.com"
                className="w-full rounded-lg border border-slate-300 bg-slate-50 pl-9 pr-3 py-2 text-sm text-slate-900 focus:border-cyan-500 focus:outline-none"
              />
            </div>
          </div>

          <div>
            <div className="flex items-center justify-between mb-1.5">
              <label className="text-xs font-medium text-slate-700">
                {lang === "bn" ? "পাসওয়ার্ড" : "Password"}
              </label>
              <Link href="/forgot-password" className="text-xs text-blue-600 hover:underline">
                {lang === "bn" ? "পাসওয়ার্ড ভুলে গেছেন?" : "Forgot password?"}
              </Link>
            </div>
            <div className="relative">
              <Lock className="absolute left-3 top-2.5 h-4 w-4 text-slate-500" />
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full rounded-lg border border-slate-300 bg-slate-50 pl-9 pr-3 py-2 text-sm text-slate-900 focus:border-cyan-500 focus:outline-none"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="flex w-full items-center justify-center gap-2 rounded-lg bg-blue-600 py-2.5 text-sm font-semibold text-white hover:bg-blue-700 disabled:opacity-50 transition"
          >
            {loading
              ? lang === "bn"
                ? "যাচাই হচ্ছে..."
                : "Signing in..."
              : lang === "bn"
              ? "লগইন করুন"
              : "Sign In"}
            <ArrowRight className="h-4 w-4" />
          </button>
        </form>

        <p className="mt-6 text-center text-xs text-slate-600">
          {lang === "bn" ? "নতুন অ্যাকাউন্ট খুলতে চান?" : "Don't have an account?"}{" "}
          <Link href="/register" className="font-semibold text-blue-600 hover:underline">
            {lang === "bn" ? "রেজিস্টার করুন" : "Create Account"}
          </Link>
        </p>
      </div>
    </div>
  );
}
