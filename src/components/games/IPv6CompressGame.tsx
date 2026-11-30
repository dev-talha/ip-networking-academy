"use client";

import { useState } from "react";
import { expandIPv6, compressIPv6 } from "@/lib/networking";
import { useLanguage } from "@/components/LanguageProvider";
import { CheckCircle2, Sparkles } from "lucide-react";

const CHALLENGES = [
  {
    full: "2001:0db8:0000:0000:0000:ff00:0042:8329",
    answer: "2001:db8::ff00:42:8329",
  },
  {
    full: "fe80:0000:0000:0000:0202:b3ff:fe1e:8329",
    answer: "fe80::202:b3ff:fe1e:8329",
  },
  {
    full: "2001:0db8:0010:0000:0000:0000:0000:0001",
    answer: "2001:db8:10::1",
  },
];

export function IPv6CompressGame({ onSolve }: { onSolve?: (xp: number) => void }) {
  const { lang } = useLanguage();
  const [liveInput, setLiveInput] = useState("2001:db8::1");
  const [idx, setIdx] = useState(0);
  const [userAnswer, setUserAnswer] = useState("");
  const [status, setStatus] = useState<"idle" | "ok" | "err">("idle");

  const expandedGroups = expandIPv6(liveInput);
  const compressed = expandedGroups ? compressIPv6(expandedGroups.join(":")) : null;

  const ch = CHALLENGES[idx];

  const checkChallenge = () => {
    const uExp = expandIPv6(userAnswer);
    const uNorm = uExp ? compressIPv6(uExp.join(":")) : "";
    if (userAnswer.trim().toLowerCase() === ch.answer || uNorm === ch.answer) {
      setStatus("ok");
      onSolve?.(25);
    } else {
      setStatus("err");
    }
  };

  return (
    <div className="rounded-2xl border border-blue-200 bg-white p-4 sm:p-6 space-y-5 shadow-sm">
      <div>
        <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-blue-600">
          <Sparkles className="h-3.5 w-3.5" />
          {lang === "bn" ? "IPv6 শর্টকাট (Compression & Expansion) গেম" : "IPv6 Compression & Expansion Game"}
        </span>
        <h3 className="text-base sm:text-lg font-bold text-slate-900">
          {lang === "bn"
            ? "বড় IPv6 অ্যাড্রেসকে কীভাবে ছোট (::) করে লিখবেন?"
            : "How to Compress & Expand 128-Bit IPv6 Addresses"}
        </h3>
      </div>

      {/* Live Expander / Compressor */}
      <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 space-y-3">
        <label className="block text-xs font-semibold text-slate-700">
          {lang === "bn" ? "যেকোনো IPv6 লিখে দেখো (উদাহরণ: 2001:db8::1 বা ::1):" : "Try any IPv6 address (e.g. 2001:db8::1 or ::1):"}
        </label>
        <input
          type="text"
          value={liveInput}
          onChange={(e) => setLiveInput(e.target.value)}
          className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 font-mono text-xs text-slate-900"
        />
        {expandedGroups ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs font-mono">
            <div className="rounded-lg bg-white border border-slate-200 p-3">
              <div className="text-[10px] font-sans text-slate-500">Full Expanded (8 Groups × 16-bit):</div>
              <div className="text-slate-900 font-bold break-all mt-1">{expandedGroups.join(":")}</div>
            </div>
            <div className="rounded-lg bg-white border border-slate-200 p-3">
              <div className="text-[10px] font-sans text-slate-500">Canonical Compressed:</div>
              <div className="text-blue-700 font-bold break-all mt-1">{compressed}</div>
            </div>
          </div>
        ) : (
          <div className="text-xs text-rose-600">Invalid IPv6 format</div>
        )}
      </div>

      {/* Interactive Compression Challenge */}
      <div className="rounded-xl border border-amber-200 bg-amber-50/70 p-4 space-y-3">
        <div className="text-xs font-bold text-amber-800">
          {lang === "bn"
            ? "চ্যালেঞ্জ: নিচের লম্বা IPv6 অ্যাড্রেসটি :: ব্যবহার করে সবচেয়ে ছোট রূপে লেখো!"
            : "Challenge: Write the shortest compressed form of this IPv6 address using ::!"}
        </div>
        <div className="font-mono text-xs sm:text-sm font-bold text-slate-900 bg-white rounded-lg border border-amber-200 p-2.5 break-all">
          {ch.full}
        </div>
        <div className="flex flex-col sm:flex-row gap-2">
          <input
            type="text"
            value={userAnswer}
            onChange={(e) => setUserAnswer(e.target.value)}
            placeholder="e.g. 2001:db8::..."
            className="flex-1 rounded-lg border border-slate-300 bg-white px-3 py-2 font-mono text-xs text-slate-900"
          />
          <button
            onClick={checkChallenge}
            className="rounded-lg bg-blue-600 px-4 py-2 text-xs font-bold text-white hover:bg-blue-700"
          >
            {lang === "bn" ? "চেক করো" : "Check"}
          </button>
        </div>

        {status === "ok" && (
          <div className="flex flex-wrap items-center justify-between gap-2 rounded-lg bg-emerald-50 border border-emerald-200 p-3 text-xs text-emerald-700 font-semibold">
            <span className="flex items-center gap-1.5">
              <CheckCircle2 className="h-4 w-4" />
              {lang === "bn" ? `একদম সঠিক! (${ch.answer}) +25 XP` : `Exact match! (${ch.answer}) +25 XP`}
            </span>
            <button
              onClick={() => {
                setIdx((i) => (i + 1) % CHALLENGES.length);
                setUserAnswer("");
                setStatus("idle");
              }}
              className="rounded bg-emerald-600 px-2.5 py-1 text-white"
            >
              Next
            </button>
          </div>
        )}
        {status === "err" && (
          <div className="text-xs text-rose-700">
            {lang === "bn"
              ? "হিন্ট: প্রতিটি গ্রুপের শুরুতে থাকা শূন্য (0) বাদ দাও এবং পরপর সব 0000 গ্রুপগুলোর বদলে :: বসাও।"
              : "Hint: Drop leading zeros in each group and replace the longest consecutive run of 0000 groups with ::."}
          </div>
        )}
      </div>
    </div>
  );
}
