"use client";

import { useState } from "react";
import { analyzeIPv4, intToIPv4, ipv4ToInt } from "@/lib/networking";
import { useLanguage } from "@/components/LanguageProvider";
import { CheckCircle2, Scissors, Sparkles } from "lucide-react";

const COLORS = [
  "bg-blue-100 border-blue-500 text-blue-800",
  "bg-emerald-500/25 border-emerald-400 text-emerald-800",
  "bg-amber-500/25 border-amber-400 text-amber-800",
  "bg-violet-500/25 border-violet-400 text-violet-200",
  "bg-rose-500/25 border-rose-400 text-rose-800",
  "bg-blue-500/25 border-blue-400 text-blue-200",
  "bg-teal-500/25 border-teal-400 text-teal-200",
  "bg-orange-500/25 border-orange-400 text-orange-200",
];

export function SubnetSlicerGame({ onSolve }: { onSolve?: (xp: number) => void }) {
  const { lang } = useLanguage();
  const [baseIp, setBaseIp] = useState("192.0.2.0");
  const [basePrefix, setBasePrefix] = useState(24);
  const [newPrefix, setNewPrefix] = useState(26);
  const [puzzleMode, setPuzzleMode] = useState(false);
  const [solved, setSolved] = useState(false);

  const baseInfo = analyzeIPv4(baseIp, basePrefix);
  const effectiveNew = Math.max(basePrefix, Math.min(30, newPrefix));
  const subnetCount = Math.pow(2, effectiveNew - basePrefix);
  const blockSize = Math.pow(2, 32 - effectiveNew);
  const usablePerSubnet = blockSize >= 4 ? blockSize - 2 : 0;

  const baseNetInt = ipv4ToInt(baseInfo.networkAddress);
  const subnets = Array.from({ length: Math.min(subnetCount, 16) }, (_, idx) => {
    const startInt = (baseNetInt + idx * blockSize) >>> 0;
    const endInt = (startInt + blockSize - 1) >>> 0;
    return {
      index: idx + 1,
      cidr: `${intToIPv4(startInt)}/${effectiveNew}`,
      network: intToIPv4(startInt),
      broadcast: intToIPv4(endInt),
      first: intToIPv4((startInt + 1) >>> 0),
      last: intToIPv4((endInt - 1) >>> 0),
      usable: usablePerSubnet,
    };
  });

  // Puzzle: "Slice 192.0.2.0/24 so each subnet has at least 60 usable hosts!" -> /26 (62 usable)
  const puzzlePassed = puzzleMode && baseInfo.networkAddress === "192.0.2.0" && basePrefix === 24 && effectiveNew === 26;

  const checkPuzzle = () => {
    if (puzzlePassed && !solved) {
      setSolved(true);
      onSolve?.(35);
    }
  };

  return (
    <div className="rounded-2xl border border-slate-200 bg-white shadow-sm p-6 space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-blue-600">
            <Scissors className="h-3.5 w-3.5" />
            {lang === "bn" ? "Subnetting স্লাইসার সিমুলেটর" : "Subnetting Slicer Simulator"}
          </span>
          <h3 className="text-lg font-bold text-slate-900">
            {lang === "bn"
              ? "একটি বড় নেটওয়ার্ককে ছোট ছোট সাবনেটে ভাগ করো"
              : "Slice a Network Block into Smaller Subnets"}
          </h3>
        </div>
        <button
          onClick={() => {
            setPuzzleMode(!puzzleMode);
            setSolved(false);
            setBaseIp("192.0.2.0");
            setBasePrefix(24);
          }}
          className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-bold transition ${
            puzzleMode
              ? "bg-amber-500 text-white"
              : "border border-amber-500/40 bg-amber-500/10 text-amber-700 hover:bg-amber-500/20"
          }`}
        >
          <Sparkles className="h-3.5 w-3.5" />
          {puzzleMode
            ? lang === "bn"
              ? "পাজল মোড চালু"
              : "Puzzle Mode Active"
            : lang === "bn"
            ? "পাজল চ্যালেঞ্জ খেলো"
            : "Play Puzzle Challenge"}
        </button>
      </div>

      {puzzleMode && (
        <div className="rounded-xl border border-amber-500/30 bg-amber-500/10 p-4 text-sm text-amber-800 flex flex-wrap items-center justify-between gap-3">
          <div>
            <strong>{lang === "bn" ? "মিশন:" : "Mission:"}</strong>{" "}
            {lang === "bn"
              ? "192.0.2.0/24 ব্লকটিকে এমনভাবে স্লাইস করো যেন প্রতিটি সাবনেটে কমপক্ষে ৬০টি Usable Host থাকে এবং সর্বোচ্চ সংখ্যক সাবনেট পাওয়া যায়।"
              : "Slice 192.0.2.0/24 so each subnet has at least 60 usable hosts while maximizing the number of subnets."}
          </div>
          <button
            onClick={checkPuzzle}
            className="rounded-lg bg-amber-400 px-3 py-1.5 text-xs font-bold text-slate-900 hover:bg-amber-300"
          >
            {lang === "bn" ? "উত্তর যাচাই করো" : "Check Answer"}
          </button>
        </div>
      )}

      {solved && (
        <div className="flex items-center gap-2 rounded-xl border border-emerald-500/40 bg-emerald-500/10 p-3 text-sm font-semibold text-emerald-700">
          <CheckCircle2 className="h-5 w-5" />
          <span>
            {lang === "bn"
              ? "সঠিক! /26 দিলে ৪টি সাবনেট পাওয়া যায় এবং প্রতিটিতে ৬২টি Usable Host থাকে। (+35 XP)"
              : "Correct! /26 gives 4 subnets with 62 usable hosts each. (+35 XP)"}
          </span>
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div>
          <label className="block text-xs text-slate-600 mb-1">Base Network IP (RFC 5737)</label>
          <input
            type="text"
            value={baseIp}
            onChange={(e) => setBaseIp(e.target.value)}
            className="w-full rounded-lg border border-slate-300 bg-slate-50 px-3 py-2 font-mono text-sm text-slate-900"
          />
        </div>
        <div>
          <label className="block text-xs text-slate-600 mb-1">Base Prefix (/{basePrefix})</label>
          <select
            value={basePrefix}
            onChange={(e) => {
              const v = Number(e.target.value);
              setBasePrefix(v);
              if (newPrefix < v) setNewPrefix(v);
            }}
            className="w-full rounded-lg border border-slate-300 bg-slate-50 px-3 py-2 font-mono text-sm text-slate-900"
          >
            {[16, 20, 22, 24, 25, 26, 27].map((p) => (
              <option key={p} value={p}>/{p}</option>
            ))}
          </select>
        </div>
        <div>
          <label className="block text-xs text-slate-600 mb-1">
            {lang === "bn" ? `স্লাইস প্রিফিক্স (/${effectiveNew})` : `Slice Prefix (/${effectiveNew})`}
          </label>
          <input
            type="range"
            min={basePrefix}
            max={30}
            value={effectiveNew}
            onChange={(e) => setNewPrefix(Number(e.target.value))}
            className="w-full accent-cyan-400 mt-2.5"
          />
        </div>
      </div>

      {/* Visual Pizza Bar */}
      <div className="space-y-2">
        <div className="flex justify-between text-xs text-slate-600">
          <span>
            {lang === "bn"
              ? `মোট সাবনেট: ${subnetCount.toLocaleString()}টি`
              : `Total Subnets: ${subnetCount.toLocaleString()}`}
          </span>
          <span>
            {lang === "bn"
              ? `প্রতি সাবনেটে Usable Host: ${usablePerSubnet.toLocaleString()}টি`
              : `Usable Hosts / Subnet: ${usablePerSubnet.toLocaleString()}`}
          </span>
        </div>
        <div className="flex w-full overflow-hidden rounded-xl border border-slate-200 bg-slate-50 p-1 gap-1">
          {subnets.map((s, idx) => (
            <div
              key={s.index}
              className={`flex-1 rounded-lg border p-2 text-center text-[11px] font-mono ${COLORS[idx % COLORS.length]}`}
              title={`${s.cidr} (${s.first} - ${s.last})`}
            >
              <div className="font-bold">S{s.index}</div>
              <div className="truncate text-[10px] opacity-85">/{effectiveNew}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Subnet Breakdown Table */}
      <div className="overflow-x-auto rounded-xl border border-slate-200">
        <table className="w-full text-left text-xs">
          <thead className="bg-slate-50 text-slate-600">
            <tr>
              <th className="px-3 py-2">#</th>
              <th className="px-3 py-2">Network</th>
              <th className="px-3 py-2">Usable Range</th>
              <th className="px-3 py-2">Broadcast</th>
              <th className="px-3 py-2 text-right">Hosts</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200 bg-white font-mono">
            {subnets.map((s) => (
              <tr key={s.index} className="hover:bg-slate-50">
                <td className="px-3 py-2 text-blue-600 font-bold">S{s.index}</td>
                <td className="px-3 py-2 text-slate-900">{s.cidr}</td>
                <td className="px-3 py-2 text-emerald-700">{s.first} – {s.last}</td>
                <td className="px-3 py-2 text-slate-700">{s.broadcast}</td>
                <td className="px-3 py-2 text-right text-amber-700">{s.usable}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
