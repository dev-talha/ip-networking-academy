"use client";

import { Suspense, useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";

function VerifyInner() {
  const params = useSearchParams();
  const token = params.get("token") || "";
  const [status, setStatus] = useState<"loading" | "ok" | "error">("loading");

  useEffect(() => {
    if (!token) {
      setStatus("error");
      return;
    }
    fetch(`/api/auth/verify-email?token=${encodeURIComponent(token)}`)
      .then((r) => setStatus(r.ok ? "ok" : "error"))
      .catch(() => setStatus("error"));
  }, [token]);

  return (
    <div className="w-full rounded-2xl border border-slate-200 bg-white p-8 text-center">
      {status === "loading" && <p className="text-slate-700">Verifying email...</p>}
      {status === "ok" && (
        <>
          <h1 className="text-xl font-bold text-emerald-400 mb-2">Email Verified!</h1>
          <Link href="/login" className="inline-block mt-3 rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white">
            Go to Login
          </Link>
        </>
      )}
      {status === "error" && <p className="text-rose-400">Verification link is invalid or expired.</p>}
    </div>
  );
}

export default function VerifyEmailPage() {
  return (
    <div className="mx-auto flex min-h-[calc(100vh-70px)] max-w-md items-center px-4">
      <Suspense fallback={<div>Loading...</div>}>
        <VerifyInner />
      </Suspense>
    </div>
  );
}
