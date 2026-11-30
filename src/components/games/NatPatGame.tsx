"use client";

import { useState } from "react";
import { useLanguage } from "@/components/LanguageProvider";
import { ArrowRight, RefreshCw, Router, Smartphone, Laptop, Tv } from "lucide-react";

interface LanDevice {
  name: string;
  privateIp: string | null;
  localPort: number;
  natPort: number | null;
}

export function NatPatGame() {
  const { lang } = useLanguage();
  const publicIp = "203.0.113.5";
  const [devices, setDevices] = useState<LanDevice[]>([
    { name: "Laptop", privateIp: null, localPort: 51204, natPort: null },
    { name: "Smartphone", privateIp: null, localPort: 52310, natPort: null },
    { name: "Smart TV", privateIp: null, localPort: 54002, natPort: null },
  ]);

  const assignDhcp = () => {
    setDevices(
      devices.map((d, i) => ({
        ...d,
        privateIp: `192.168.1.${10 + i}`,
      }))
    );
  };

  const triggerNat = (idx: number) => {
    setDevices((prev) =>
      prev.map((d, i) =>
        i === idx && d.privateIp
          ? { ...d, natPort: 60001 + i }
          : d
      )
    );
  };

  const reset = () => {
    setDevices(devices.map((d) => ({ ...d, privateIp: null, natPort: null })));
  };

  const icons = [Laptop, Smartphone, Tv];

  return (
    <div className="rounded-2xl border border-blue-200 bg-white p-4 sm:p-6 space-y-5 shadow-sm">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <span className="text-xs font-semibold text-blue-600">
            {lang === "bn" ? "ইন্টারেক্টিভ ল্যাব: DHCP + NAT & PAT" : "Interactive Lab: DHCP + NAT & PAT"}
          </span>
          <h3 className="text-base sm:text-lg font-bold text-slate-900">
            {lang === "bn"
              ? "কীভাবে ১টি Public IP দিয়ে বাসার সব ডিভাইস ইন্টারনেট চালায়?"
              : "How All Home Devices Share 1 Public IP via NAT & PAT"}
          </h3>
        </div>
        <div className="flex gap-2">
          <button
            onClick={assignDhcp}
            className="rounded-lg bg-blue-600 px-3.5 py-1.5 text-xs font-bold text-white hover:bg-blue-700"
          >
            {lang === "bn" ? "১. DHCP থেকে IP নাও" : "1. Assign DHCP IPs"}
          </button>
          <button onClick={reset} className="rounded-lg border border-slate-200 p-1.5 text-slate-600 hover:bg-slate-100">
            <RefreshCw className="h-4 w-4" />
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 items-center">
        {/* LAN Devices */}
        <div className="space-y-2.5">
          <div className="text-xs font-bold text-slate-500 uppercase">LAN (Private RFC 1918)</div>
          {devices.map((d, i) => {
            const Icon = icons[i];
            return (
              <div key={d.name} className="rounded-xl border border-slate-200 bg-slate-50 p-3 flex items-center justify-between gap-2">
                <div className="flex items-center gap-2.5">
                  <Icon className="h-5 w-5 text-blue-600" />
                  <div>
                    <div className="text-xs font-bold text-slate-900">{d.name}</div>
                    <div className="font-mono text-[11px] text-slate-600">
                      {d.privateIp ? `${d.privateIp}:${d.localPort}` : "No IP (Run DHCP)"}
                    </div>
                  </div>
                </div>
                <button
                  disabled={!d.privateIp}
                  onClick={() => triggerNat(i)}
                  className="rounded-lg bg-emerald-600 px-2.5 py-1 text-[11px] font-bold text-white disabled:opacity-40 hover:bg-emerald-700"
                >
                  {lang === "bn" ? "বাইরে পাঠাও" : "Send Out"}
                </button>
              </div>
            );
          })}
        </div>

        {/* NAT Router Table */}
        <div className="rounded-2xl border border-blue-200 bg-blue-50/70 p-4 space-y-3">
          <div className="flex items-center gap-2 text-xs font-bold text-blue-800">
            <Router className="h-4 w-4" />
            <span>Router NAT / PAT Translation Table</span>
          </div>
          <div className="space-y-1.5 text-[11px] font-mono">
            {devices.filter((d) => d.natPort).length === 0 ? (
              <div className="text-slate-500 font-sans">
                {lang === "bn"
                  ? "প্রথমে DHCP থেকে IP নিয়ে যেকোনো ডিভাইসের 'বাইরে পাঠাও' বাটনে ক্লিক করো।"
                  : "Assign DHCP IPs first, then click 'Send Out' on a device."}
              </div>
            ) : (
              devices
                .filter((d) => d.natPort)
                .map((d) => (
                  <div key={d.name} className="rounded-lg bg-white border border-blue-200 p-2 flex flex-wrap items-center justify-between gap-1">
                    <span className="text-slate-700">{d.privateIp}:{d.localPort}</span>
                    <ArrowRight className="h-3 w-3 text-blue-600" />
                    <span className="font-bold text-emerald-700">{publicIp}:{d.natPort}</span>
                  </div>
                ))
            )}
          </div>
        </div>

        {/* Public Internet Side */}
        <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 space-y-2 text-xs">
          <div className="font-bold text-slate-500 uppercase">WAN (Public Internet)</div>
          <div className="font-mono text-sm font-bold text-emerald-700">Public IP: {publicIp}</div>
          <p className="text-slate-600 leading-relaxed">
            {lang === "bn"
              ? "বাইরের ওয়েব সার্ভার শুধু রাউটারের Public IP (203.0.113.5) এবং আলাদা Port (60001, 60002...) দেখতে পায়। একে PAT (Port Address Translation) বলে।"
              : "External servers only see the router's single Public IP (203.0.113.5) with unique translated ports (60001, 60002...). That's PAT!"}
          </p>
        </div>
      </div>
    </div>
  );
}
