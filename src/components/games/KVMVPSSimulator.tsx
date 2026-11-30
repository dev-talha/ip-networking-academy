"use client";

import { useState } from "react";
import { useLanguage } from "@/components/LanguageProvider";
import { Server, CheckCircle2, AlertTriangle, Plus } from "lucide-react";

interface VpsNode {
  name: string;
  ipv6: string;
  gateway: string;
  mode: "/128" | "/64";
}

export function KVMVPSSimulator() {
  const { lang } = useLanguage();
  const [poolMode, setPoolMode] = useState<"/128" | "/64">("/128");
  const [vpsList, setVpsList] = useState<VpsNode[]>([
    { name: "VPS-001", ipv6: "2001:db8:100::10/128", gateway: "2001:db8:100::1", mode: "/128" },
    { name: "VPS-002", ipv6: "2001:db8:100::11/128", gateway: "2001:db8:100::1", mode: "/128" },
  ]);
  const [testStatus, setTestStatus] = useState<string | null>(null);

  const addVps = () => {
    const num = vpsList.length + 1;
    const padded = String(num).padStart(3, "0");
    if (poolMode === "/128") {
      setVpsList([
        ...vpsList,
        {
          name: `VPS-${padded}`,
          ipv6: `2001:db8:100::${10 + num - 1}/128`,
          gateway: "2001:db8:100::1",
          mode: "/128",
        },
      ]);
    } else {
      setVpsList([
        ...vpsList,
        {
          name: `VPS-${padded}`,
          ipv6: `2001:db8:10${num}::/64`,
          gateway: "2001:db8:1::1",
          mode: "/64",
        },
      ]);
    }
    setTestStatus(null);
  };

  const runConnectivityTest = () => {
    const valid = vpsList.every((v) => v.ipv6.includes("2001:db8:") && v.gateway.includes("2001:db8:"));
    setTestStatus(valid ? "ok" : "err");
  };

  return (
    <div className="rounded-2xl border border-slate-200 bg-white shadow-sm p-6 space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-blue-600">
            <Server className="h-3.5 w-3.5" />
            {lang === "bn" ? "KVM VPS হাইপারভাইজার IPv6 ল্যাব" : "KVM VPS Hypervisor IPv6 Allocation Lab"}
          </span>
          <h3 className="text-lg font-bold text-slate-900">
            {lang === "bn"
              ? "হোস্টিং প্রভাইডার সিনারিও (/128 হোস্ট পুল বনাম /64 সাবনেট)"
              : "Hosting Provider Scenario (/128 Host Pool vs /64 Subnet)"}
          </h3>
        </div>

        <div className="flex gap-2">
          <button
            onClick={() => {
              setPoolMode("/128");
              setVpsList([
                { name: "VPS-001", ipv6: "2001:db8:100::10/128", gateway: "2001:db8:100::1", mode: "/128" },
                { name: "VPS-002", ipv6: "2001:db8:100::11/128", gateway: "2001:db8:100::1", mode: "/128" },
              ]);
            }}
            className={`rounded-lg px-3 py-1.5 text-xs font-semibold ${
              poolMode === "/128" ? "bg-blue-600 text-white" : "border border-slate-300 text-slate-700"
            }`}
          >
            Routed /128 per VPS
          </button>
          <button
            onClick={() => {
              setPoolMode("/64");
              setVpsList([
                { name: "VPS-001", ipv6: "2001:db8:101::/64", gateway: "2001:db8:1::1", mode: "/64" },
                { name: "VPS-002", ipv6: "2001:db8:102::/64", gateway: "2001:db8:1::1", mode: "/64" },
              ]);
            }}
            className={`rounded-lg px-3 py-1.5 text-xs font-semibold ${
              poolMode === "/64" ? "bg-blue-600 text-white" : "border border-slate-300 text-slate-700"
            }`}
          >
            Dedicated /64 per VPS
          </button>
        </div>
      </div>

      <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 text-xs text-slate-700 leading-relaxed">
        {poolMode === "/128"
          ? lang === "bn"
            ? "এখানে Edge Router একটি /64 পুল (2001:db8:100::/64) থেকে প্রতিটি KVM VPS-কে ১টি করে /128 হোস্ট অ্যাড্রেস দিচ্ছে (NDP Proxy / Static Route-এর মাধ্যমে)। প্রতিটি VPS-এর জন্য আলাদা /64 দেওয়া বাধ্যতামূলক নয়।"
            : "Here the Edge Router allocates individual /128 host addresses from a /64 pool (2001:db8:100::/64) via static routes or NDP proxy. Every VPS does not strictly require its own /64."
          : lang === "bn"
          ? "এখানে ISP-র /48 ব্লক থেকে প্রতিটি KVM VPS-কে নিজস্ব /64 সাবনেট রাউট করা হচ্ছে—যাতে VPS-এর ভেতরে কন্টেইনার বা সাব-নেটওয়ার্ক চালানো যায়।"
          : "Here each KVM VPS receives its own routed /64 subnet from a /48 pool—ideal when running containers or sub-networks inside the VPS."}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        {vpsList.map((vps, i) => (
          <div key={i} className="rounded-xl border border-slate-200 bg-slate-50 p-3.5 space-y-2 text-xs">
            <div className="flex items-center justify-between">
              <span className="font-bold text-blue-700">{vps.name} (tap{i} → br0)</span>
              <span className="rounded bg-slate-800 px-2 py-0.5 font-mono text-[11px] text-emerald-700">
                {vps.mode}
              </span>
            </div>
            <div className="grid grid-cols-1 gap-1.5 font-mono">
              <input
                type="text"
                value={vps.ipv6}
                onChange={(e) => {
                  const next = [...vpsList];
                  next[i] = { ...vps, ipv6: e.target.value };
                  setVpsList(next);
                }}
                className="rounded border border-slate-300 bg-white px-2 py-1 text-slate-900"
              />
              <input
                type="text"
                value={vps.gateway}
                onChange={(e) => {
                  const next = [...vpsList];
                  next[i] = { ...vps, gateway: e.target.value };
                  setVpsList(next);
                }}
                className="rounded border border-slate-300 bg-white px-2 py-1 text-slate-700"
              />
            </div>
          </div>
        ))}
      </div>

      <div className="flex flex-wrap gap-3">
        <button
          onClick={addVps}
          className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-slate-50 px-3.5 py-2 text-xs font-semibold text-slate-900 hover:border-blue-400"
        >
          <Plus className="h-3.5 w-3.5" />
          {lang === "bn" ? "নতুন VPS যোগ করো" : "Add VPS Instance"}
        </button>
        <button
          onClick={runConnectivityTest}
          className="inline-flex items-center gap-1.5 rounded-lg bg-blue-600 px-4 py-2 text-xs font-bold text-white hover:bg-blue-700"
        >
          {lang === "bn" ? "রাউটিং ও কানেক্টিভিটি টেস্ট করো" : "Test Routing & Connectivity"}
        </button>
      </div>

      {testStatus === "ok" && (
        <div className="flex items-center gap-2 rounded-xl border border-emerald-500/40 bg-emerald-500/10 p-3 text-xs text-emerald-700">
          <CheckCircle2 className="h-4 w-4" />
          <span>
            {lang === "bn"
              ? "সকল VPS-এর IPv6 রাউটিং ও গেটওয়ে কনফিগারেশন সঠিক রয়েছে!"
              : "All VPS IPv6 routes and gateway configurations passed!"}
          </span>
        </div>
      )}
      {testStatus === "err" && (
        <div className="flex items-center gap-2 rounded-xl border border-rose-500/40 bg-rose-500/10 p-3 text-xs text-rose-700">
          <AlertTriangle className="h-4 w-4" />
          <span>
            {lang === "bn"
              ? "একটি বা একাধিক VPS-এর IPv6 বা Gateway প্রিফিক্স (2001:db8:) মিলছে না!"
              : "One or more VPS IPv6 addresses or gateways do not match the 2001:db8: routed prefix!"}
          </span>
        </div>
      )}
    </div>
  );
}
