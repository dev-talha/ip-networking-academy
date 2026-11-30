"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { useLanguage } from "@/components/LanguageProvider";
import { Laptop, Router, Server, Globe, Pause, Play, RotateCcw, StepForward, Network } from "lucide-react";

const STEPS = [
  {
    node: "Client (Your Laptop)",
    icon: Laptop,
    srcIp: "192.168.1.10",
    dstIp: "203.0.113.50",
    srcMac: "AA:11:22:33:44:01",
    dstMac: "BB:99:88:77:66:01 (Router)",
    bn: "১. আপনার ল্যাপটপ (Client) ওয়েবসাইট দেখার জন্য একটি ডাটা প্যাকেট তৈরি করে। গন্তব্য ভিন্ন নেটওয়ার্কে থাকায় প্যাকেটটি প্রথমে Router-এর MAC Address-এ পাঠানো হয়।",
    en: "1. Your Laptop (Client) creates a packet to reach 203.0.113.50. Because the destination is outside the LAN, it addresses the Ethernet frame to the Router's MAC.",
  },
  {
    node: "Switch (LAN)",
    icon: Network,
    srcIp: "192.168.1.10",
    dstIp: "203.0.113.50",
    srcMac: "AA:11:22:33:44:01",
    dstMac: "BB:99:88:77:66:01",
    bn: "২. Switch শুধু MAC Address দেখে কাজ করে (Layer 2)। এটি আপনার ল্যাপটপ থেকে প্যাকেটটি সরাসরি বাসার/অফিসের Router-এর পোর্টে পৌঁছে দেয়।",
    en: "2. The Switch inspects only MAC addresses (Layer 2) and forwards the frame cleanly to the Router port.",
  },
  {
    node: "Home Router (Gateway + NAT)",
    icon: Router,
    srcIp: "198.51.100.25 (NAT Public IP)",
    dstIp: "203.0.113.50",
    srcMac: "BB:99:88:77:66:02",
    dstMac: "CC:44:55:66:77:01 (ISP)",
    bn: "৩. Router (Default Gateway) প্রাইভেট IP (192.168.1.10)-কে NAT করে পাবলিক IP-তে বদলে দেয় এবং ISP-র রাউটারের দিকে পাঠিয়ে দেয়।",
    en: "3. The Router (Gateway) performs NAT from private IP to public IP and forwards the packet toward the ISP.",
  },
  {
    node: "ISP & Internet Backbone",
    icon: Globe,
    srcIp: "198.51.100.25",
    dstIp: "203.0.113.50",
    srcMac: "Hop-by-Hop Router MAC",
    dstMac: "Next-Hop Router MAC",
    bn: "৪. আপনার ISP রাউটিং টেবিল (BGP) দেখে একাধিক আন্তর্জাতিক রাউটার পার হয়ে প্যাকেটটিকে টার্গেট সার্ভারের দেশে পৌঁছে দেয়।",
    en: "4. Your ISP routes the packet across Internet backbone hops using routing tables toward the destination network.",
  },
  {
    node: "Destination Web Server",
    icon: Server,
    srcIp: "203.0.113.50",
    dstIp: "198.51.100.25",
    srcMac: "DD:00:11:22:33:99",
    dstMac: "Server Gateway MAC",
    bn: "৫. ওয়েব সার্ভার প্যাকেটটি রিসিভ করে ওয়েবপেজের উত্তর তৈরি করে একই পথে আপনার ল্যাপটপে ফেরত পাঠায়!",
    en: "5. The Web Server receives the packet and sends the webpage response back along the return path!",
  },
];

export function PacketJourneyGame() {
  const { lang } = useLanguage();
  const [stepIdx, setStepIdx] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [speedMs, setSpeedMs] = useState(1800);

  useEffect(() => {
    if (!playing) return;
    const t = setInterval(() => {
      setStepIdx((prev) => {
        if (prev >= STEPS.length - 1) {
          setPlaying(false);
          return prev;
        }
        return prev + 1;
      });
    }, speedMs);
    return () => clearInterval(t);
  }, [playing, speedMs]);

  const current = STEPS[stepIdx];

  return (
    <div className="rounded-2xl border border-blue-200 bg-white p-4 sm:p-6 space-y-5 shadow-sm">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <span className="text-xs font-semibold text-blue-600">
            {lang === "bn" ? "ইন্টারেক্টিভ অ্যানিমেশন: প্যাকেট যাত্রা" : "Interactive Animation: Packet Journey"}
          </span>
          <h3 className="text-base sm:text-lg font-bold text-slate-900">
            {lang === "bn"
              ? "ডিভাইসগুলোর ভেতর দিয়ে ডাটা কীভাবে ভ্রমণ করে?"
              : "How Data Packets Travel Between Devices"}
          </h3>
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          <button
            onClick={() => setPlaying(!playing)}
            className="inline-flex items-center gap-1 rounded-lg bg-blue-600 px-3 py-1.5 text-xs font-bold text-white hover:bg-blue-700"
          >
            {playing ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
            {playing ? (lang === "bn" ? "থামাও" : "Pause") : lang === "bn" ? "চালু করো" : "Play"}
          </button>
          <button
            onClick={() => {
              setPlaying(false);
              setStepIdx((s) => (s + 1) % STEPS.length);
            }}
            className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-100"
          >
            <StepForward className="h-3.5 w-3.5" />
            {lang === "bn" ? "পরের ধাপ" : "Step"}
          </button>
          <button
            onClick={() => setSpeedMs(speedMs === 1800 ? 3000 : 1800)}
            className="rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1.5 text-xs font-semibold text-slate-700"
          >
            {speedMs === 1800 ? "1x" : "0.5x (Slow)"}
          </button>
          <button
            onClick={() => {
              setPlaying(false);
              setStepIdx(0);
            }}
            className="rounded-lg border border-slate-200 p-1.5 text-slate-600 hover:bg-slate-100"
            title="Reset"
          >
            <RotateCcw className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>

      {/* Interactive Node Track */}
      <div className="grid grid-cols-2 sm:grid-cols-5 gap-2.5">
        {STEPS.map((st, idx) => {
          const Icon = st.icon;
          const active = idx === stepIdx;
          const passed = idx < stepIdx;
          return (
            <button
              key={st.node}
              onClick={() => {
                setPlaying(false);
                setStepIdx(idx);
              }}
              className={`relative rounded-xl border p-3 text-left transition ${
                active
                  ? "border-blue-500 bg-blue-50 ring-2 ring-blue-200"
                  : passed
                  ? "border-emerald-300 bg-emerald-50/70"
                  : "border-slate-200 bg-slate-50 hover:border-slate-300"
              }`}
            >
              <Icon className={`h-6 w-6 mb-2 ${active ? "text-blue-600" : passed ? "text-emerald-600" : "text-slate-400"}`} />
              <div className="text-xs font-bold text-slate-900 leading-snug">{st.node}</div>
              {active && (
                <motion.div
                  layoutId="packetDot"
                  className="mt-2 inline-block rounded-full bg-blue-600 px-2 py-0.5 text-[10px] font-bold text-white"
                >
                  📦 Packet Here
                </motion.div>
              )}
            </button>
          );
        })}
      </div>

      {/* Live Packet Header Inspector */}
      <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 space-y-3">
        <p className="text-xs sm:text-sm font-medium text-slate-800 leading-relaxed">
          {lang === "bn" ? current.bn : current.en}
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs font-mono">
          <div className="rounded-lg border border-slate-200 bg-white p-2.5">
            <div className="text-[10px] uppercase text-slate-400 font-sans font-semibold">Layer 3 — IP Header</div>
            <div className="text-blue-700 mt-1">Src IP: {current.srcIp}</div>
            <div className="text-emerald-700">Dst IP: {current.dstIp}</div>
          </div>
          <div className="rounded-lg border border-slate-200 bg-white p-2.5">
            <div className="text-[10px] uppercase text-slate-400 font-sans font-semibold">Layer 2 — MAC Header</div>
            <div className="text-slate-700 mt-1">Src MAC: {current.srcMac}</div>
            <div className="text-slate-700">Dst MAC: {current.dstMac}</div>
          </div>
        </div>
      </div>
    </div>
  );
}
