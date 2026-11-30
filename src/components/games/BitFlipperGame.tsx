"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { useLanguage } from "@/components/LanguageProvider";
import { CheckCircle2, RefreshCw, Sparkles, Trophy } from "lucide-react";

const BIT_WEIGHTS = [128, 64, 32, 16, 8, 4, 2, 1];
const TARGETS = [192, 168, 10, 172, 255, 42, 203, 113];

export function BitFlipperGame({ onSolve }: { onSolve?: (xp: number) => void }) {
  const { lang } = useLanguage();
  const [bits, setBits] = useState<number[]>([1, 1, 0, 0, 0, 0, 0, 0]);
  const [targetIdx, setTargetIdx] = useState(0);
  const [solvedCount, setSolvedCount] = useState(0);
  const [justSolved, setJustSolved] = useState(false);

  const target = TARGETS[targetIdx % TARGETS.length];
  const decimalValue = bits.reduce((sum, b, idx) => sum + (b ? BIT_WEIGHTS[idx] : 0), 0);
  const isMatch = decimalValue === target;

  const toggleBit = (idx: number) => {
    const next = [...bits];
    next[idx] = next[idx] ? 0 : 1;
    setBits(next);
    const nextVal = next.reduce((sum, b, i) => sum + (b ? BIT_WEIGHTS[i] : 0), 0);
    if (nextVal === target && !justSolved) {
      setJustSolved(true);
      setSolvedCount((c) => c + 1);
      onSolve?.(20);
    }
  };

  const nextChallenge = () => {
    setBits([0, 0, 0, 0, 0, 0, 0, 0]);
    setTargetIdx((i) => (i + 1) % TARGETS.length);
    setJustSolved(false);
  };

  return (
    <div className="rounded-2xl border border-blue-200 bg-white shadow-sm p-6 shadow-xl space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-blue-600">
            <Sparkles className="h-3.5 w-3.5" />
            {lang === "bn" ? "মিনি-গেম: Bit-Flipper (8-Bit Octet)" : "Mini-Game: Bit-Flipper (8-Bit Octet)"}
          </span>
          <h3 className="text-lg font-bold text-slate-900 mt-0.5">
            {lang === "bn"
              ? `সুইচ অন-অফ করে ডেসিমেল ${target} তৈরি করো!`
              : `Flip the switches to make decimal ${target}!`}
          </h3>
        </div>
        <div className="flex items-center gap-2 rounded-full border border-amber-500/30 bg-amber-500/10 px-3 py-1 text-xs font-bold text-amber-700">
          <Trophy className="h-3.5 w-3.5" />
          <span>{lang === "bn" ? `জিতেছো: ${solvedCount}` : `Solved: ${solvedCount}`}</span>
        </div>
      </div>

      {/* 8-bit switches */}
      <div className="grid grid-cols-4 sm:grid-cols-8 gap-2.5">
        {bits.map((bit, i) => (
          <motion.button
            key={i}
            whileTap={{ scale: 0.92 }}
            onClick={() => toggleBit(i)}
            className={`flex flex-col items-center rounded-xl border p-3 transition ${
              bit === 1
                ? "border-blue-500 bg-blue-50 text-slate-900 shadow-lg shadow-cyan-500/15"
                : "border-slate-300 bg-slate-50 text-slate-600 hover:border-slate-500"
            }`}
          >
            <span className="text-[10px] font-mono text-slate-600 mb-1">2^{7 - i}</span>
            <span className="text-xs font-bold text-blue-700 mb-2">{BIT_WEIGHTS[i]}</span>
            <span
              className={`flex h-8 w-8 items-center justify-center rounded-lg font-mono text-base font-extrabold ${
                bit === 1 ? "bg-cyan-400 text-slate-900" : "bg-slate-100 text-slate-700"
              }`}
            >
              {bit}
            </span>
          </motion.button>
        ))}
      </div>

      {/* Live Output */}
      <div className="flex flex-wrap items-center justify-between gap-4 rounded-xl border border-slate-200 bg-slate-50 p-4">
        <div className="space-y-1">
          <div className="text-xs text-slate-600">
            {lang === "bn" ? "বাইনারি মান (Binary):" : "Binary Value:"}
          </div>
          <div className="font-mono text-lg font-bold tracking-widest text-blue-700">
            {bits.join("")}
          </div>
        </div>

        <div className="text-right space-y-1">
          <div className="text-xs text-slate-600">
            {lang === "bn" ? "বর্তমান ডেসিমেল:" : "Current Decimal:"}
          </div>
          <div className={`font-mono text-2xl font-extrabold ${isMatch ? "text-emerald-400" : "text-slate-900"}`}>
            {decimalValue} <span className="text-xs font-normal text-slate-500">/ {target}</span>
          </div>
        </div>
      </div>

      {isMatch && (
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-emerald-500/40 bg-emerald-500/10 p-4"
        >
          <div className="flex items-center gap-2 text-sm font-semibold text-emerald-700">
            <CheckCircle2 className="h-5 w-5" />
            <span>
              {lang === "bn"
                ? `দারুণ! ${bits.join("")} = ${target} (+20 XP)`
                : `Awesome! ${bits.join("")} = ${target} (+20 XP)`}
            </span>
          </div>
          <button
            onClick={nextChallenge}
            className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-600 px-3.5 py-1.5 text-xs font-bold text-white hover:bg-emerald-400"
          >
            <RefreshCw className="h-3.5 w-3.5" />
            {lang === "bn" ? "পরের চ্যালেঞ্জ" : "Next Target"}
          </button>
        </motion.div>
      )}
    </div>
  );
}
