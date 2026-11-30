"use client";

import { useState } from "react";
import { analyzeIPv4 } from "@/lib/networking";
import { useLanguage } from "@/components/LanguageProvider";

const PRESETS = [
  { label: "RFC 5737 Doc", ip: "192.0.2.45", prefix: 24 },
  { label: "Private LAN", ip: "192.168.1.15", prefix: 24 },
  { label: "Corp Private", ip: "10.20.30.40", prefix: 16 },
  { label: "Loopback", ip: "127.0.0.1", prefix: 8 },
  { label: "APIPA", ip: "169.254.12.5", prefix: 16 },
];

export function IPv4Inspector() {
  const { lang } = useLanguage();
  const [ip, setIp] = useState("192.0.2.45");
  const [prefix, setPrefix] = useState(24);
  const info = analyzeIPv4(ip, prefix);

  return (
    <div className="rounded-2xl border border-slate-200 bg-white shadow-sm p-6 space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h3 className="text-lg font-bold text-slate-900">
          {lang === "bn" ? "IPv4 লাইভ স্ট্রাকচার ইনস্পেক্টর" : "IPv4 Live Structure Inspector"}
        </h3>
        <div className="flex flex-wrap gap-1.5">
          {PRESETS.map((p) => (
            <button
              key={p.label}
              onClick={() => {
                setIp(p.ip);
                setPrefix(p.prefix);
              }}
              className="rounded-md border border-slate-300 bg-slate-50 px-2.5 py-1 text-[11px] text-slate-700 hover:border-blue-400 hover:text-blue-700"
            >
              {p.label}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        <div className="sm:col-span-2">
          <label className="block text-xs text-slate-600 mb-1">
            {lang === "bn" ? "IPv4 অ্যাড্রেস লিখুন" : "Enter IPv4 Address"}
          </label>
          <input
            type="text"
            value={ip}
            onChange={(e) => setIp(e.target.value)}
            className="w-full rounded-lg border border-slate-300 bg-slate-50 px-3 py-2 font-mono text-sm text-slate-900 focus:border-cyan-500 focus:outline-none"
          />
        </div>
        <div>
          <label className="block text-xs text-slate-600 mb-1">CIDR Prefix (/{prefix})</label>
          <input
            type="range"
            min={1}
            max={32}
            value={prefix}
            onChange={(e) => setPrefix(Number(e.target.value))}
            className="w-full accent-cyan-400 mt-2"
          />
        </div>
      </div>

      {!info.valid ? (
        <div className="rounded-xl border border-rose-500/40 bg-rose-500/10 p-4 text-sm text-rose-700">
          {lang === "bn" ? "সঠিক IPv4 অ্যাড্রেস দিন (যেমন: 192.0.2.45)" : "Enter a valid IPv4 address (e.g., 192.0.2.45)"}
        </div>
      ) : (
        <>
          {/* 32-bit Visual Bar */}
          <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 space-y-2">
            <div className="flex justify-between text-[11px] text-slate-600">
              <span className="text-blue-600 font-semibold">
                Network Bits: {info.prefix}
              </span>
              <span className="text-emerald-400 font-semibold">
                Host Bits: {32 - info.prefix}
              </span>
            </div>
            <div className="grid grid-cols-4 gap-2">
              {info.binaryOctets.map((bin, oIdx) => (
                <div key={oIdx} className="rounded-lg border border-slate-200 bg-white p-2 text-center">
                  <div className="text-xs font-mono text-slate-600 mb-1">{info.octets[oIdx]}</div>
                  <div className="flex justify-center gap-0.5 font-mono text-xs">
                    {bin.split("").map((b, bIdx) => {
                      const bitPos = oIdx * 8 + bIdx;
                      const isNet = bitPos < info.prefix;
                      return (
                        <span
                          key={bIdx}
                          className={`px-0.5 rounded ${
                            isNet ? "bg-blue-50 text-blue-700" : "bg-emerald-500/20 text-emerald-700"
                          }`}
                        >
                          {b}
                        </span>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
            <div className="rounded-xl border border-slate-200 bg-slate-50 p-3">
              <div className="text-slate-600">Scope</div>
              <div className="font-semibold text-blue-700 mt-1">{info.scopeType}</div>
            </div>
            <div className="rounded-xl border border-slate-200 bg-slate-50 p-3">
              <div className="text-slate-600">Subnet Mask</div>
              <div className="font-mono font-semibold text-slate-900 mt-1">{info.netmask}</div>
            </div>
            <div className="rounded-xl border border-slate-200 bg-slate-50 p-3">
              <div className="text-slate-600">Network / Broadcast</div>
              <div className="font-mono font-semibold text-slate-900 mt-1">
                {info.networkAddress} / {info.broadcastAddress}
              </div>
            </div>
            <div className="rounded-xl border border-slate-200 bg-slate-50 p-3">
              <div className="text-slate-600">Usable Hosts ({info.usableHosts.toLocaleString()})</div>
              <div className="font-mono font-semibold text-emerald-700 mt-1">
                {info.firstUsable} – {info.lastUsable}
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
