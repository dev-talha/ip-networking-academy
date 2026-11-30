"use client";

import { useState } from "react";
import { useLanguage } from "@/components/LanguageProvider";
import { ZeroBasicsGame } from "@/components/games/ZeroBasicsGame";
import { PacketJourneyGame } from "@/components/games/PacketJourneyGame";
import { NatPatGame } from "@/components/games/NatPatGame";
import { IPv6CompressGame } from "@/components/games/IPv6CompressGame";
import { BitFlipperGame } from "@/components/games/BitFlipperGame";
import { IPv4Inspector } from "@/components/games/IPv4Inspector";
import { SubnetSlicerGame } from "@/components/games/SubnetSlicerGame";
import { IPv6PrefixSimulator } from "@/components/games/IPv6PrefixSimulator";
import { NetworkTopologyBuilder } from "@/components/games/NetworkTopologyBuilder";
import { DNSSimulator } from "@/components/games/DNSSimulator";
import { KVMVPSSimulator } from "@/components/games/KVMVPSSimulator";
import { SimulatedTerminal } from "@/components/games/SimulatedTerminal";

const LAB_TABS = [
  { id: "zero-basics", bn: "০. সুইচ ও ঠিকানা গেম", en: "0. Zero Basics" },
  { id: "packet-journey", bn: "১. প্যাকেট যাত্রা", en: "1. Packet Journey" },
  { id: "bit-flipper", bn: "২. Bit-Flipper গেম", en: "2. Bit-Flipper" },
  { id: "nat-pat", bn: "৩. DHCP ও NAT/PAT", en: "3. DHCP & NAT/PAT" },
  { id: "ipv4", bn: "৪. IPv4 ইনস্পেক্টর", en: "4. IPv4 Inspector" },
  { id: "subnet", bn: "৫. Subnet স্লাইসার", en: "5. Subnet Slicer" },
  { id: "ipv6-compress", bn: "৬. IPv6 শর্টকাট (::)", en: "6. IPv6 Compress" },
  { id: "ipv6", bn: "৭. IPv6 প্রিফিক্স ল্যাব", en: "7. IPv6 Prefix Lab" },
  { id: "network", bn: "৮. ISP ও হোম নেটওয়ার্ক", en: "8. ISP & Home Builder" },
  { id: "dns", bn: "৯. DNS সিমুলেটর", en: "9. DNS Simulator" },
  { id: "kvm", bn: "১০. KVM VPS ল্যাব", en: "10. KVM VPS Lab" },
  { id: "terminal", bn: "১১. টার্মিনাল (CLI)", en: "11. Terminal CLI" },
] as const;

type LabTabId = (typeof LAB_TABS)[number]["id"];

export default function LabsPage() {
  const { lang } = useLanguage();
  const [active, setActive] = useState<LabTabId>("zero-basics");

  const handleXp = async (xp: number) => {
    try {
      await fetch("/api/progress/xp", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ xp, action: `lab_${active}` }),
      });
    } catch {
      // ignore if guest
    }
  };

  return (
    <main className="mx-auto max-w-6xl px-4 py-6 sm:py-8 space-y-6">
      <div>
        <h1 className="text-2xl sm:text-3xl font-bold text-slate-900">
          {lang === "bn" ? "ইন্টারঅ্যাক্টিভ নেটওয়ার্কিং ল্যাব ও গেমস" : "Interactive Networking Labs & Games"}
        </h1>
        <p className="text-xs sm:text-sm text-slate-600 mt-1">
          {lang === "bn"
            ? "প্রতিটি টুলে হাতে-কলমে খেলে লাইভ ফলাফল দেখো এবং XP অর্জন করো"
            : "Practice hands-on with live visualizations and earn XP"}
        </p>
      </div>

      <div className="flex gap-2 overflow-x-auto pb-3 border-b border-slate-200">
        {LAB_TABS.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActive(tab.id)}
            className={`shrink-0 whitespace-nowrap rounded-xl px-3.5 py-2 text-xs font-semibold transition ${
              active === tab.id
                ? "bg-blue-600 text-white shadow-sm"
                : "border border-slate-200 bg-white text-slate-700 hover:border-blue-400"
            }`}
          >
            {lang === "bn" ? tab.bn : tab.en}
          </button>
        ))}
      </div>

      <div>
        {active === "zero-basics" && <ZeroBasicsGame onSolve={handleXp} />}
        {active === "packet-journey" && <PacketJourneyGame />}
        {active === "bit-flipper" && <BitFlipperGame onSolve={handleXp} />}
        {active === "nat-pat" && <NatPatGame />}
        {active === "ipv4" && <IPv4Inspector />}
        {active === "subnet" && <SubnetSlicerGame onSolve={handleXp} />}
        {active === "ipv6-compress" && <IPv6CompressGame onSolve={handleXp} />}
        {active === "ipv6" && <IPv6PrefixSimulator />}
        {active === "network" && <NetworkTopologyBuilder />}
        {active === "dns" && <DNSSimulator />}
        {active === "kvm" && <KVMVPSSimulator />}
        {active === "terminal" && <SimulatedTerminal />}
      </div>
    </main>
  );
}
