"use client";

import { useState } from "react";
import { analyzeIPv6Prefix } from "@/lib/networking";
import { useLanguage } from "@/components/LanguageProvider";
import { Info, Layers } from "lucide-react";

const PRESET_PREFIXES = [32, 40, 48, 52, 54, 56, 60, 64, 80, 96, 112, 118, 120, 124, 126, 127, 128];

export function IPv6PrefixSimulator() {
  const { lang } = useLanguage();
  const [baseAddr, setBaseAddr] = useState("2001:db8:abcd::");
  const [prefix, setPrefix] = useState(64);
  const info = analyzeIPv6Prefix(baseAddr, prefix);

  const netPct = (prefix / 128) * 100;

  return (
    <div className="rounded-2xl border border-blue-200 bg-white shadow-sm p-6 space-y-5 shadow-xl">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-blue-600">
            <Layers className="h-3.5 w-3.5" />
            {lang === "bn" ? "IPv6 প্রিফিক্স সিমুলেটর (/1 থেকে /128)" : "Interactive IPv6 Prefix Simulator (/1 – /128)"}
          </span>
          <h3 className="text-lg font-bold text-slate-900">
            {lang === "bn"
              ? "১২৮-বিট IPv6 ব্লক ও ক্যাপাসিটি ভিজ্যুয়ালাইজার"
              : "128-Bit IPv6 Block & Capacity Visualizer"}
          </h3>
        </div>
        <span className="rounded-full border border-slate-300 bg-slate-50 px-3 py-1 font-mono text-xs text-blue-700">
          RFC 3849: 2001:db8::/32
        </span>
      </div>

      {/* Presets */}
      <div className="flex flex-wrap gap-1.5">
        {PRESET_PREFIXES.map((p) => (
          <button
            key={p}
            onClick={() => setPrefix(p)}
            className={`rounded-lg px-2.5 py-1 font-mono text-xs font-semibold transition ${
              prefix === p
                ? "bg-blue-600 text-white"
                : "border border-slate-300 bg-slate-50 text-slate-700 hover:border-blue-400"
            }`}
          >
            /{p}
          </button>
        ))}
      </div>

      {/* Input + Slider */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-xs text-slate-600 mb-1">
            {lang === "bn" ? "IPv6 বেস অ্যাড্রেস (উদাহরণ: 2001:db8::)" : "Base IPv6 Address (e.g. 2001:db8::)"}
          </label>
          <input
            type="text"
            value={baseAddr}
            onChange={(e) => setBaseAddr(e.target.value)}
            className="w-full rounded-lg border border-slate-300 bg-slate-50 px-3 py-2 font-mono text-sm text-slate-900 focus:border-cyan-500 focus:outline-none"
          />
        </div>
        <div>
          <div className="flex justify-between text-xs text-slate-600 mb-1">
            <span>Prefix Length: <strong className="text-blue-700">/{prefix}</strong></span>
            <span>Host Bits: <strong className="text-emerald-700">{128 - prefix}</strong></span>
          </div>
          <input
            type="range"
            min={1}
            max={128}
            value={prefix}
            onChange={(e) => setPrefix(Number(e.target.value))}
            className="w-full accent-cyan-400 mt-2"
          />
        </div>
      </div>

      {/* 128-bit Visual Progress Bar */}
      <div className="space-y-1.5">
        <div className="flex justify-between text-xs">
          <span className="text-blue-600 font-semibold">Network Prefix: {prefix} bits</span>
          <span className="text-emerald-400 font-semibold">Remaining / Host Bits: {128 - prefix} bits</span>
        </div>
        <div className="h-5 w-full overflow-hidden rounded-full bg-emerald-500/25 border border-slate-300 flex">
          <div
            style={{ width: `${netPct}%` }}
            className="h-full bg-gradient-to-r from-cyan-500 to-blue-500 transition-all duration-150"
          />
        </div>
      </div>

      {!info.valid ? (
        <div className="rounded-xl border border-rose-500/40 bg-rose-500/10 p-4 text-sm text-rose-700">
          {lang === "bn" ? "সঠিক IPv6 অ্যাড্রেস দিন (যেমন: 2001:db8::)" : "Please enter a valid IPv6 address"}
        </div>
      ) : (
        <>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
            <div className="rounded-xl border border-slate-200 bg-slate-50 p-3.5">
              <div className="text-slate-600">{lang === "bn" ? "মোট ক্যাপাসিটি" : "Total Address Capacity"}</div>
              <div className="font-mono text-base font-bold text-amber-700 mt-1">
                2^{info.hostBits} = {info.totalAddressesFormatted}
              </div>
            </div>
            <div className="rounded-xl border border-slate-200 bg-slate-50 p-3.5">
              <div className="text-slate-600">{lang === "bn" ? "Compressed ফরম্যাট" : "Compressed Notation"}</div>
              <div className="font-mono text-sm font-bold text-blue-700 mt-1 break-all">
                {info.compressed}
              </div>
            </div>
            <div className="rounded-xl border border-slate-200 bg-slate-50 p-3.5">
              <div className="text-slate-600">{lang === "bn" ? "/64 সাবনেট সংখ্যা" : "/64 Subnets Available"}</div>
              <div className="font-mono text-base font-bold text-emerald-700 mt-1">
                {prefix <= 64 ? info.subnets64CountFormatted : "N/A (< /64)"}
              </div>
            </div>
          </div>

          <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 space-y-2 font-mono text-xs">
            <div>
              <span className="text-slate-600">Expanded Start: </span>
              <span className="text-slate-900 break-all">{info.expandedStart}</span>
            </div>
            <div>
              <span className="text-slate-600">Expanded End:&nbsp;&nbsp; </span>
              <span className="text-slate-900 break-all">{info.expandedEnd}</span>
            </div>
          </div>

          <div className="flex items-start gap-2.5 rounded-xl border border-blue-200 bg-blue-50 p-4 text-xs text-slate-700 leading-relaxed">
            <Info className="h-4 w-4 text-blue-600 shrink-0 mt-0.5" />
            <div>
              <p className="font-semibold mb-1">{lang === "bn" ? info.usageNoteBn : info.usageNoteEn}</p>
              <p className="text-slate-700">
                {lang === "bn"
                  ? "মনে রাখবে: IPv6-এ কোনো Class A/B/C নেই। /64 হলো সাধারণ LAN ও SLAAC-এর স্ট্যান্ডার্ড। /118-এ ১,০২৪টি অ্যাড্রেস থাকলেও সেটি সাধারণ SLAAC LAN নয়; আপস্ট্রিম রাউটিং পলিসির ওপর নির্ভর করে স্ট্যাটিক হোস্ট পুলে ব্যবহৃত হয়।"
                  : "Note: IPv6 has no Class A/B/C. /64 is standard for ordinary LANs/SLAAC. A /118 contains 1,024 addresses mathematically but is not a normal SLAAC LAN subnet; usage depends on upstream routing policy."}
              </p>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
