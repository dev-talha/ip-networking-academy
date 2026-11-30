"use client";

import { Suspense, useState } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import { useLanguage } from "@/components/LanguageProvider";

function ResetForm() {
  const { lang } = useLanguage();
  const params = useSearchParams();
  const router = useRouter();
  const token = params.get("token") || "";
  const [password, setPassword] = useState("");
  const [msg, setMsg] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const res = await fetch("/api/auth/reset-password", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ token, password }),
    });
    if (res.ok) {
      router.push("/login");
    } else {
      const data = await res.json();
      setMsg(data.error || "Failed");
    }
  };

  return (
    <div className="w-full rounded-2xl border border-slate-200 bg-white p-8">
      <h1 className="text-xl font-bold text-slate-900 mb-4">
        {lang === "bn" ? "নতুন পাসওয়ার্ড দিন" : "Set New Password"}
      </h1>
      {msg && <p className="mb-3 text-xs text-rose-400">{msg}</p>}
      <form onSubmit={handleSubmit} className="space-y-4">
        <input
          type="password"
          required
          minLength={6}
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="New password"
          className="w-full rounded-lg border border-slate-300 bg-slate-50 px-3 py-2 text-sm text-slate-900"
        />
        <button type="submit" className="w-full rounded-lg bg-blue-600 py-2 text-sm font-semibold text-white">
          {lang === "bn" ? "আপডেট করুন" : "Update Password"}
        </button>
      </form>
    </div>
  );
}

export default function ResetPasswordPage() {
  return (
    <div className="mx-auto flex min-h-[calc(100vh-70px)] max-w-md items-center px-4">
      <Suspense fallback={<div className="text-slate-600">Loading...</div>}>
        <ResetForm />
      </Suspense>
    </div>
  );
}
