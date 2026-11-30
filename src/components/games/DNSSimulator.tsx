"use client";

import { useState } from "react";
import { useLanguage } from "@/components/LanguageProvider";
import { Globe, Play, ArrowRight } from "lucide-react";

interface DnsRecord {
  type: "A" | "AAAA" | "CNAME" | "MX" | "NS" | "PTR";
  host: string;
  value: string;
}

export function DNSSimulator() {
  const { lang } = useLanguage();
  const [domain, setDomain] = useState("example.com");
  const [records, setRecords] = useState<DnsRecord[]>([
    { type: "A", host: "@", value: "192.0.2.10" },
    { type: "AAAA", host: "@", value: "2001:db8::10" },
    { type: "MX", host: "@", value: "mail.example.com (10)" },
    { type: "NS", host: "@", value: "ns1.example.com" },
    { type: "PTR", host: "10.2.0.192.in-addr.arpa", value: "web.example.com" },
  ]);
  const [queryType, setQueryType] = useState<DnsRecord["type"]>("AAAA");
  const [step, setStep] = useState(0);

  const matched = records.find((r) => r.type === queryType);

  const simulateLookup = () => {
    setStep(1);
    setTimeout(() => setStep(2), 400);
    setTimeout(() => setStep(3), 800);
    setTimeout(() => setStep(4), 1200);
  };

  return (
    <div className="rounded-2xl border border-slate-200 bg-white shadow-sm p-6 space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-blue-600">
            <Globe className="h-3.5 w-3.5" />
            {lang === "bn" ? "DNS জোন ও রেজোলিউশন সিমুলেটর" : "Interactive DNS Zone & Resolution Simulator"}
          </span>
          <h3 className="text-lg font-bold text-slate-900">{domain}</h3>
        </div>
        <div className="flex items-center gap-2">
          <select
            value={queryType}
            onChange={(e) => setQueryType(e.target.value as DnsRecord["type"])}
            className="rounded-lg border border-slate-300 bg-slate-50 px-2.5 py-1.5 text-xs font-mono text-slate-900"
          >
            {["A", "AAAA", "MX", "NS", "PTR"].map((t) => (
              <option key={t} value={t}>{t} Record</option>
            ))}
          </select>
          <button
            onClick={simulateLookup}
            className="inline-flex items-center gap-1.5 rounded-lg bg-blue-600 px-3.5 py-1.5 text-xs font-bold text-white hover:bg-blue-700"
          >
            <Play className="h-3.5 w-3.5 fill-current" />
            {lang === "bn" ? "রেজলভ করো" : "Resolve"}
          </button>
        </div>
      </div>

      {/* Animation Pipeline */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-center text-xs">
        {[
          { idx: 1, title: "1. Browser", sub: domain },
          { idx: 2, title: "2. DNS Resolver", sub: `Query: ${queryType}` },
          { idx: 3, title: "3. Authoritative DNS", sub: matched ? matched.value : "NXDOMAIN" },
          { idx: 4, title: "4. Web Server", sub: lang === "bn" ? "ওয়েবসাইট লোড" : "Connected" },
        ].map((item) => (
          <div
            key={item.idx}
            className={`rounded-xl border p-3 transition ${
              step >= item.idx
                ? "border-blue-500 bg-blue-50 text-slate-900"
                : "border-slate-200 bg-slate-50 text-slate-500"
            }`}
          >
            <div className="font-bold flex items-center justify-center gap-1">
              {item.title} {item.idx < 4 && <ArrowRight className="h-3 w-3 hidden sm:inline" />}
            </div>
            <div className="font-mono text-[11px] text-blue-700 mt-1 truncate">{item.sub}</div>
          </div>
        ))}
      </div>

      {/* Editable Zone Table */}
      <div className="overflow-x-auto rounded-xl border border-slate-200">
        <table className="w-full text-left text-xs">
          <thead className="bg-slate-50 text-slate-600">
            <tr>
              <th className="px-3 py-2">Type</th>
              <th className="px-3 py-2">Host</th>
              <th className="px-3 py-2">Value</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200 bg-white font-mono">
            {records.map((rec, i) => (
              <tr key={i}>
                <td className="px-3 py-2 font-bold text-blue-600">{rec.type}</td>
                <td className="px-3 py-2 text-slate-700">{rec.host}</td>
                <td className="px-3 py-2">
                  <input
                    type="text"
                    value={rec.value}
                    onChange={(e) => {
                      const next = [...records];
                      next[i] = { ...rec, value: e.target.value };
                      setRecords(next);
                    }}
                    className="w-full rounded border border-slate-300 bg-slate-50 px-2 py-1 text-xs text-slate-900"
                  />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
