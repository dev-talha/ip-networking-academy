"use client";

import { useState } from "react";
import { useLanguage } from "@/components/LanguageProvider";
import { Globe, Search, AlertCircle } from "lucide-react";

export default function LiveToolsPage() {
  const { lang } = useLanguage();
  const [type, setType] = useState<"myip" | "dns" | "rdap" | "ptr">("dns");
  const [target, setTarget] = useState("google.com");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<any>(null);

  const runLookup = async (e?: React.FormEvent) => {
    e?.preventDefault();
    setLoading(true);
    setResult(null);
    try {
      const res = await fetch(`/api/tools/lookup?type=${type}&target=${encodeURIComponent(target)}`);
      const json = await res.json();
      setResult(json);
    } catch {
      setResult({ ok: false, error: "Network request failed" });
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="mx-auto max-w-4xl px-4 py-8 space-y-6">
      <div>
        <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 text-xs font-semibold text-emerald-700 mb-2">
          <Globe className="h-3.5 w-3.5" />
          {lang === "bn" ? "রিয়েল-ওয়ার্ল্ড লাইভ ইন্টারনেট টুলস" : "Live Real-World Internet Tools"}
        </span>
        <h1 className="text-2xl font-bold text-slate-900">
          {lang === "bn" ? "লাইভ DNS, RDAP/WHOIS ও Public IP লুকআপ" : "Live DNS, RDAP/WHOIS & Public IP Lookup"}
        </h1>
        <p className="text-xs text-slate-600 mt-1">
          {lang === "bn"
            ? "এটি সিমুলেশন নয়—সরাসরি লাইভ ইন্টারনেট থেকে ডাটা এনে সোর্স ও টাইমস্ট্যাম্পসহ দেখায়।"
            : "This fetches live real-world Internet data with source and timestamp (separate from simulators)."}
        </p>
      </div>

      <form onSubmit={runLookup} className="rounded-2xl border border-slate-200 bg-white p-5 space-y-4">
        <div className="flex flex-wrap gap-2">
          {(
            [
              ["dns", "DNS Lookup (A/AAAA/MX/NS)"],
              ["rdap", "RDAP / IP WHOIS"],
              ["ptr", "Reverse DNS (PTR)"],
              ["myip", "My Public IP"],
            ] as const
          ).map(([k, label]) => (
            <button
              type="button"
              key={k}
              onClick={() => {
                setType(k);
                if (k === "rdap" || k === "ptr") setTarget("1.1.1.1");
                if (k === "dns") setTarget("google.com");
              }}
              className={`rounded-lg px-3 py-1.5 text-xs font-semibold ${
                type === k ? "bg-blue-600 text-white" : "border border-slate-300 text-slate-700"
              }`}
            >
              {label}
            </button>
          ))}
        </div>

        <div className="flex gap-2">
          {type !== "myip" && (
            <input
              type="text"
              value={target}
              onChange={(e) => setTarget(e.target.value)}
              placeholder={type === "dns" ? "example.com" : "1.1.1.1 or 2606:4700:4700::1111"}
              className="flex-1 rounded-lg border border-slate-300 bg-slate-50 px-3 py-2 font-mono text-sm text-slate-900"
            />
          )}
          <button
            type="submit"
            disabled={loading}
            className="inline-flex items-center gap-1.5 rounded-lg bg-blue-600 px-5 py-2 text-sm font-bold text-white hover:bg-blue-700"
          >
            <Search className="h-4 w-4" />
            {loading ? "Checking..." : lang === "bn" ? "লুকআপ করো" : "Run Lookup"}
          </button>
        </div>
      </form>

      {result && (
        <div className="rounded-2xl border border-slate-200 bg-slate-50 p-5 space-y-3">
          <div className="flex flex-wrap justify-between text-xs text-slate-600 border-b border-slate-200 pb-2">
            <span>Source: <strong className="text-blue-700">{result.source}</strong></span>
            <span>Timestamp: <strong className="text-slate-700">{result.timestamp}</strong></span>
          </div>
          {!result.ok ? (
            <div className="flex items-center gap-2 text-xs text-rose-700">
              <AlertCircle className="h-4 w-4" />
              <span>{result.error}</span>
            </div>
          ) : (
            <pre className="overflow-x-auto font-mono text-xs text-emerald-700">
              {JSON.stringify(result.data, null, 2)}
            </pre>
          )}
        </div>
      )}
    </main>
  );
}
