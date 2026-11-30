"use client";

import { useState } from "react";
import Link from "next/link";
import { useLanguage } from "@/components/LanguageProvider";

export default function ForgotPasswordPage() {
  const { lang } = useLanguage();
  const [email, setEmail] = useState("");
  const [sent, setSent] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    await fetch("/api/auth/forgot-password", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email }),
    });
    setSent(true);
  };

  return (
    <div className="mx-auto flex min-h-[calc(100vh-70px)] max-w-md items-center px-4">
      <div className="w-full rounded-2xl border border-slate-200 bg-white p-8">
        <h1 className="text-xl font-bold text-slate-900 mb-2">
          {lang === "bn" ? "পাসওয়ার্ড রিসেট করুন" : "Reset Password"}
        </h1>
        {sent ? (
          <div className="rounded-lg border border-emerald-500/30 bg-emerald-500/10 p-4 text-sm text-emerald-700">
            {lang === "bn"
              ? "আপনার ইমেইলে পাসওয়ার্ড রিসেট লিংক পাঠানো হয়েছে (যদি অ্যাকাউন্ট থাকে)।"
              : "If that email is registered, a password reset link has been sent."}
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="student@example.com"
              className="w-full rounded-lg border border-slate-300 bg-slate-50 px-3 py-2 text-sm text-slate-900"
            />
            <button type="submit" className="w-full rounded-lg bg-blue-600 py-2 text-sm font-semibold text-white">
              {lang === "bn" ? "রিসেট লিংক পাঠান" : "Send Reset Link"}
            </button>
          </form>
        )}
        <div className="mt-4 text-center">
          <Link href="/login" className="text-xs text-blue-600 hover:underline">
            {lang === "bn" ? "লগইনে ফিরে যান" : "Back to login"}
          </Link>
        </div>
      </div>
    </div>
  );
}
