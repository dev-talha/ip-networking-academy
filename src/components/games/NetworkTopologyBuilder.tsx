"use client";

import { useState } from "react";
import { ReactFlow, Background, Controls, type Node, type Edge } from "@xyflow/react";
import "@xyflow/react/dist/style.css";
import { motion } from "framer-motion";
import { useLanguage } from "@/components/LanguageProvider";
import { Play, AlertTriangle, CheckCircle2, Globe, Network } from "lucide-react";

type Mode = "home" | "isp_bd" | "global_rir";

const INITIAL_NODES: Record<Mode, Node[]> = {
  home: [
    { id: "internet", position: { x: 20, y: 80 }, data: { label: "🌐 Internet" }, style: { background: "#ffffff", color: "#1d4ed8", border: "1px solid #06B6D4", borderRadius: 12 } },
    { id: "onu", position: { x: 180, y: 80 }, data: { label: "📡 Fiber ONU" }, style: { background: "#ffffff", color: "#0f172a", border: "1px solid #cbd5e1", borderRadius: 12 } },
    { id: "router", position: { x: 350, y: 80 }, data: { label: "📶 Home Router (192.168.1.1)" }, style: { background: "#eff6ff", color: "#047857", border: "1px solid #10B981", borderRadius: 12 } },
    { id: "laptop", position: { x: 560, y: 20 }, data: { label: "💻 Laptop (192.168.1.10)" }, style: { background: "#ffffff", color: "#0f172a", border: "1px solid #cbd5e1", borderRadius: 12 } },
    { id: "nas", position: { x: 560, y: 140 }, data: { label: "🗄️ Home NAS (2001:db8:1::10)" }, style: { background: "#ffffff", color: "#0f172a", border: "1px solid #cbd5e1", borderRadius: 12 } },
  ],
  isp_bd: [
    { id: "intl", position: { x: 10, y: 90 }, data: { label: "🌍 International Upstream" }, style: { background: "#ffffff", color: "#1d4ed8", border: "1px solid #06B6D4", borderRadius: 12 } },
    { id: "iig", position: { x: 190, y: 40 }, data: { label: "🏢 IIG (Bangladesh)" }, style: { background: "#eff6ff", color: "#b45309", border: "1px solid #F59E0B", borderRadius: 12 } },
    { id: "nix", position: { x: 190, y: 150 }, data: { label: "🔀 NIX (BDIX Peering)" }, style: { background: "#eff6ff", color: "#6d28d9", border: "1px solid #8B5CF6", borderRadius: 12 } },
    { id: "nttn", position: { x: 380, y: 90 }, data: { label: "🔌 NTTN Fiber Backbone" }, style: { background: "#ffffff", color: "#0f172a", border: "1px solid #cbd5e1", borderRadius: 12 } },
    { id: "local_isp", position: { x: 560, y: 90 }, data: { label: "🏠 Local ISP → Customer" }, style: { background: "#ffffff", color: "#047857", border: "1px solid #10B981", borderRadius: 12 } },
  ],
  global_rir: [
    { id: "iana", position: { x: 250, y: 10 }, data: { label: "🌐 IANA (Global Pool)" }, style: { background: "#eff6ff", color: "#1d4ed8", border: "1px solid #06B6D4", borderRadius: 12 } },
    { id: "apnic", position: { x: 60, y: 100 }, data: { label: "🌏 APNIC (Asia-Pacific)" }, style: { background: "#ffffff", color: "#047857", border: "1px solid #10B981", borderRadius: 12 } },
    { id: "ripe", position: { x: 260, y: 100 }, data: { label: "🌍 RIPE NCC (Europe)" }, style: { background: "#ffffff", color: "#94A3B8", border: "1px solid #cbd5e1", borderRadius: 12 } },
    { id: "arin", position: { x: 450, y: 100 }, data: { label: "🌎 ARIN / LACNIC / AFRINIC" }, style: { background: "#ffffff", color: "#94A3B8", border: "1px solid #cbd5e1", borderRadius: 12 } },
    { id: "lir", position: { x: 60, y: 190 }, data: { label: "🏢 LIR / National ISP (2001:db8::/32)" }, style: { background: "#eff6ff", color: "#b45309", border: "1px solid #F59E0B", borderRadius: 12 } },
  ],
};

const INITIAL_EDGES: Record<Mode, Edge[]> = {
  home: [
    { id: "e1", source: "internet", target: "onu", animated: true },
    { id: "e2", source: "onu", target: "router", animated: true },
    { id: "e3", source: "router", target: "laptop", animated: true },
    { id: "e4", source: "router", target: "nas", animated: true },
  ],
  isp_bd: [
    { id: "b1", source: "intl", target: "iig", animated: true },
    { id: "b2", source: "iig", target: "nttn", animated: true },
    { id: "b3", source: "nix", target: "nttn", animated: true },
    { id: "b4", source: "nttn", target: "local_isp", animated: true },
  ],
  global_rir: [
    { id: "r1", source: "iana", target: "apnic", animated: true },
    { id: "r2", source: "iana", target: "ripe" },
    { id: "r3", source: "iana", target: "arin" },
    { id: "r4", source: "apnic", target: "lir", animated: true },
  ],
};

export function NetworkTopologyBuilder({ defaultMode = "home" }: { defaultMode?: Mode }) {
  const { lang } = useLanguage();
  const [mode, setMode] = useState<Mode>(defaultMode);
  const [gateway, setGateway] = useState("192.168.1.1");
  const [firewallOpen, setFirewallOpen] = useState(true);
  const [simResult, setSimResult] = useState<"idle" | "running" | "success" | "fail">("idle");

  const runPacketSim = () => {
    setSimResult("running");
    setTimeout(() => {
      if (mode === "home" && (gateway.trim() !== "192.168.1.1" || !firewallOpen)) {
        setSimResult("fail");
      } else {
        setSimResult("success");
      }
    }, 900);
  };

  return (
    <div className="rounded-2xl border border-slate-200 bg-white shadow-sm p-6 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-blue-600">
            <Network className="h-3.5 w-3.5" />
            {lang === "bn" ? "ভিজ্যুয়াল নেটওয়ার্ক ও প্যাকেট সিমুলেটর" : "Visual Network & Packet Simulator"}
          </span>
          <h3 className="text-lg font-bold text-slate-900">
            {mode === "home"
              ? lang === "bn"
                ? "হোম নেটওয়ার্ক ও রিমোট অ্যাক্সেস"
                : "Home Network & Remote Access"
              : mode === "isp_bd"
              ? lang === "bn"
                ? "বাংলাদেশ ISP আর্কিটেকচার (IIG, NTTN, NIX)"
                : "Bangladesh ISP Architecture (IIG, NTTN, NIX)"
              : lang === "bn"
              ? "গ্লোবাল IP ডিস্ট্রিবিউশন (IANA → APNIC → ISP)"
              : "Global IP Distribution (IANA → APNIC → ISP)"}
          </h3>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {(
            [
              ["home", lang === "bn" ? "হোম নেটওয়ার্ক" : "Home Network"],
              ["isp_bd", lang === "bn" ? "বাংলাদেশ ISP" : "Bangladesh ISP"],
              ["global_rir", lang === "bn" ? "গ্লোবাল RIR" : "Global RIR"],
            ] as const
          ).map(([k, label]) => (
            <button
              key={k}
              onClick={() => {
                setMode(k);
                setSimResult("idle");
              }}
              className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
                mode === k
                  ? "bg-blue-600 text-white"
                  : "border border-slate-300 bg-slate-50 text-slate-700"
              }`}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      {/* Interactive Canvas */}
      <div className="h-72 w-full rounded-xl border border-slate-200 bg-slate-50 overflow-hidden">
        <ReactFlow
          nodes={INITIAL_NODES[mode]}
          edges={INITIAL_EDGES[mode]}
          fitView
          proOptions={{ hideAttribution: true }}
        >
          <Background color="#e2e8f0" gap={20} />
          <Controls />
        </ReactFlow>
      </div>

      {/* Controls & Packet Test */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-200 bg-slate-50 p-4">
        {mode === "home" ? (
          <div className="flex flex-wrap items-center gap-3 text-xs">
            <label className="text-slate-600">
              Gateway IP:
              <input
                type="text"
                value={gateway}
                onChange={(e) => setGateway(e.target.value)}
                className="ml-2 rounded border border-slate-300 bg-white px-2 py-1 font-mono text-slate-900 w-32"
              />
            </label>
            <label className="flex items-center gap-1.5 text-slate-700 cursor-pointer">
              <input
                type="checkbox"
                checked={firewallOpen}
                onChange={(e) => setFirewallOpen(e.target.checked)}
                className="accent-cyan-400"
              />
              {lang === "bn" ? "IPv6 ফায়ারওয়াল রুল অনুমোদিত" : "Firewall Rule Allowed"}
            </label>
          </div>
        ) : mode === "isp_bd" ? (
          <div className="text-xs text-slate-700 flex items-center gap-2">
            <Globe className="h-4 w-4 text-blue-600" />
            <span>
              {lang === "bn"
                ? "BTRC রেগুলেশন অনুযায়ী IIG আন্তর্জাতিক ট্র্যাফিক আনে, NIX লোকাল ট্র্যাফিক রাউট করে, আর NTTN ফাইবার ব্যাকবোন দেয়।"
                : "Under BTRC policy, IIG carries international transit, NIX peers domestic traffic, and NTTN provides fiber backbone."}
            </span>
          </div>
        ) : (
          <div className="text-xs text-slate-700">
            {lang === "bn"
              ? "IP Allocation (IANA → APNIC → LIR/ISP) এবং Internet Bandwidth Traffic Flow দুটি আলাদা সিস্টেম!"
              : "IP Resource Allocation (IANA → APNIC → ISP) and Bandwidth Traffic Delivery are two separate systems!"}
          </div>
        )}

        <button
          onClick={runPacketSim}
          className="inline-flex items-center gap-1.5 rounded-lg bg-blue-600 px-4 py-2 text-xs font-bold text-white hover:bg-blue-700 transition"
        >
          <Play className="h-3.5 w-3.5 fill-current" />
          {lang === "bn" ? "প্যাকেট পাঠাও (Simulate)" : "Send Packet"}
        </button>
      </div>

      {simResult === "running" && (
        <motion.div
          initial={{ width: "0%" }}
          animate={{ width: "100%" }}
          transition={{ duration: 0.8 }}
          className="h-1.5 rounded-full bg-gradient-to-r from-cyan-400 to-emerald-400"
        />
      )}

      {simResult === "success" && (
        <div className="flex items-center gap-2 rounded-xl border border-emerald-500/40 bg-emerald-500/10 p-3 text-xs text-emerald-700">
          <CheckCircle2 className="h-4 w-4 shrink-0" />
          <span>
            {lang === "bn"
              ? "প্যাকেট সফলভাবে গন্তব্যে পৌঁছেছে এবং উত্তর ফিরে এসেছে! (RTT: 12ms)"
              : "Packet reached destination and returned successfully! (Simulated RTT: 12ms)"}
          </span>
        </div>
      )}

      {simResult === "fail" && (
        <div className="flex items-center gap-2 rounded-xl border border-rose-500/40 bg-rose-500/10 p-3 text-xs text-rose-700">
          <AlertTriangle className="h-4 w-4 shrink-0" />
          <span>
            {gateway.trim() !== "192.168.1.1"
              ? lang === "bn"
                ? "প্যাকেট ড্রপ হয়েছে! Default Gateway অবশ্যই রাউটারের IP (192.168.1.1) হতে হবে।"
                : "Packet dropped! Default Gateway must match the router IP (192.168.1.1)."
              : lang === "bn"
              ? "পাবলিক IP থাকা সত্ত্বেও ফায়ারওয়াল রুল ব্লক থাকায় রিমোট অ্যাক্সেস ব্যর্থ হয়েছে।"
              : "Even with a Public IP, remote access failed because the Firewall Rule blocked the port."}
          </span>
        </div>
      )}
    </div>
  );
}
