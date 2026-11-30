"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useLanguage } from "./LanguageProvider";
import { ZeroBasicsGame } from "./games/ZeroBasicsGame";
import { PacketJourneyGame } from "./games/PacketJourneyGame";
import { NatPatGame } from "./games/NatPatGame";
import { IPv6CompressGame } from "./games/IPv6CompressGame";
import { BitFlipperGame } from "./games/BitFlipperGame";
import { IPv4Inspector } from "./games/IPv4Inspector";
import { SubnetSlicerGame } from "./games/SubnetSlicerGame";
import { IPv6PrefixSimulator } from "./games/IPv6PrefixSimulator";
import { NetworkTopologyBuilder } from "./games/NetworkTopologyBuilder";
import { DNSSimulator } from "./games/DNSSimulator";
import { KVMVPSSimulator } from "./games/KVMVPSSimulator";
import { SimulatedTerminal } from "./games/SimulatedTerminal";
import { ArrowLeft, ArrowRight, CheckCircle2, Lightbulb, Target, Sparkles } from "lucide-react";

interface TranslationBlock {
  lang: string;
  title: string;
  objectives: string[];
  simpleExplanation: string;
  visualExplanation: string;
  realWorldExample: string;
  stepByStepDemo: string[];
  summary: string;
  knowledgeCheck: {
    question: string;
    options: string[];
    answerIndex: number;
    explanation: string;
  } | null;
}

export function LessonViewerClient({
  lessonId,
  levelNumber,
  xpReward,
  interactiveType,
  bn,
  en,
  initiallyCompleted,
  nextSlug,
  loggedIn,
}: {
  lessonId: string;
  levelNumber: number;
  xpReward: number;
  interactiveType: string | null;
  bn: TranslationBlock;
  en: TranslationBlock;
  initiallyCompleted: boolean;
  nextSlug: string | null;
  loggedIn: boolean;
}) {
  const { lang } = useLanguage();
  const router = useRouter();
  const content = lang === "bn" ? bn : en;

  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [checked, setChecked] = useState(false);
  const [completed, setCompleted] = useState(initiallyCompleted);
  const [saving, setSaving] = useState(false);
  const [xpBanner, setXpBanner] = useState<string | null>(null);

  const kc = content.knowledgeCheck;
  const isCorrect = kc ? selectedOption === kc.answerIndex : true;

  const handleComplete = async () => {
    if (!loggedIn) {
      router.push("/login");
      return;
    }
    setSaving(true);
    try {
      const res = await fetch("/api/progress", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          lessonId,
          knowledgeCheckDone: checked && isCorrect,
          interactiveDone: true,
        }),
      });
      const data = await res.json();
      setCompleted(true);
      if (data.xpAwarded > 0) {
        setXpBanner(
          lang === "bn"
            ? `অভিনন্দন! লেসন সম্পন্ন করে +${data.xpAwarded} XP পেয়েছো!`
            : `Congratulations! Lesson completed (+${data.xpAwarded} XP)!`
        );
      }
      router.refresh();
    } finally {
      setSaving(false);
    }
  };

  return (
    <main className="mx-auto max-w-5xl px-4 py-8 space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <Link href="/quest" className="inline-flex items-center gap-1.5 text-xs font-semibold text-blue-600 hover:underline">
          <ArrowLeft className="h-3.5 w-3.5" />
          {lang === "bn" ? "কোয়েস্ট ম্যাপে ফিরে যান" : "Back to Quest Map"}
        </Link>
        <div className="flex items-center gap-2">
          {nextSlug && !completed && (
            <button
              onClick={async () => {
                if (loggedIn) {
                  await fetch("/api/progress", {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify({ lessonId, knowledgeCheckDone: false, interactiveDone: false }),
                  }).catch(() => {});
                }
                router.push(`/quest/${nextSlug}`);
              }}
              className="rounded-full border border-slate-300 bg-white px-3 py-1 text-xs font-semibold text-slate-700 hover:border-blue-400 hover:text-blue-600 transition"
            >
              {lang === "bn" ? "আগে থেকেই জানি? Skip করুন ⏭️" : "Already know this? Skip ⏭️"}
            </button>
          )}
          <span className="rounded-full border border-blue-200 bg-blue-50 px-3 py-1 font-mono text-xs text-blue-700">
            LEVEL {String(levelNumber).padStart(2, "0")} · +{xpReward} XP
          </span>
        </div>
      </div>

      <h1 className="text-2xl md:text-3xl font-extrabold text-slate-900">{content.title}</h1>

      {/* Learning Objectives */}
      <section className="rounded-2xl border border-slate-200 bg-white shadow-sm p-5">
        <h2 className="flex items-center gap-2 text-sm font-bold text-blue-700 mb-3">
          <Target className="h-4 w-4" />
          {lang === "bn" ? "এই লেসন থেকে যা শিখবেন" : "Learning Objectives"}
        </h2>
        <ul className="space-y-1.5 text-sm text-slate-700 list-disc pl-5">
          {content.objectives.map((obj, idx) => (
            <li key={idx}>{obj}</li>
          ))}
        </ul>
      </section>

      {/* Simple Explanation */}
      <section className="rounded-2xl border border-slate-200 bg-white shadow-sm p-6 space-y-3">
        <h2 className="text-base font-bold text-slate-900">
          {lang === "bn" ? "সহজ ভাষায় ধারণা" : "Simple Explanation"}
        </h2>
        <p className="text-sm text-slate-800 leading-relaxed">{content.simpleExplanation}</p>
        <p className="text-xs text-blue-700 pt-1">{content.visualExplanation}</p>
      </section>

      {/* Embedded Interactive Game / Simulator */}
      <section>
        {interactiveType === "zero-basics" && <ZeroBasicsGame />}
        {interactiveType === "packet-journey" && <PacketJourneyGame />}
        {interactiveType === "nat-pat" && <NatPatGame />}
        {interactiveType === "ipv6-compress" && <IPv6CompressGame />}
        {interactiveType === "bit-flipper" && <BitFlipperGame />}
        {interactiveType === "ipv4-inspector" && <IPv4Inspector />}
        {interactiveType === "subnet-slicer" && <SubnetSlicerGame />}
        {interactiveType === "ipv6-slider" && <IPv6PrefixSimulator />}
        {interactiveType === "network-home" && <NetworkTopologyBuilder defaultMode="home" />}
        {interactiveType === "network-isp" && <NetworkTopologyBuilder defaultMode="isp_bd" />}
        {interactiveType === "network-global" && <NetworkTopologyBuilder defaultMode="global_rir" />}
        {interactiveType === "dns-sim" && <DNSSimulator />}
        {interactiveType === "kvm-sim" && <KVMVPSSimulator />}
        {interactiveType === "terminal" && <SimulatedTerminal />}
      </section>

      {/* Real-world Example & Step-by-Step */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <section className="rounded-2xl border border-slate-200 bg-white shadow-sm p-5 space-y-2">
          <h2 className="flex items-center gap-2 text-sm font-bold text-amber-700">
            <Lightbulb className="h-4 w-4" />
            {lang === "bn" ? "বাস্তব জীবনের উদাহরণ" : "Real-World Example"}
          </h2>
          <p className="text-xs text-slate-700 leading-relaxed">{content.realWorldExample}</p>
        </section>

        <section className="rounded-2xl border border-slate-200 bg-white shadow-sm p-5 space-y-2">
          <h2 className="text-sm font-bold text-emerald-700">
            {lang === "bn" ? "ধাপে ধাপে কার্যপ্রণালী" : "Step-by-Step Demonstration"}
          </h2>
          <ol className="space-y-1 text-xs text-slate-700 list-decimal pl-4">
            {content.stepByStepDemo.map((s, idx) => (
              <li key={idx}>{s}</li>
            ))}
          </ol>
        </section>
      </div>

      {/* Knowledge Check */}
      {kc && (
        <section className="rounded-2xl border border-blue-200 bg-white shadow-sm p-6 space-y-4">
          <h2 className="flex items-center gap-2 text-base font-bold text-slate-900">
            <Sparkles className="h-4 w-4 text-blue-600" />
            {lang === "bn" ? "Knowledge Check (নিজেকে যাচাই করো)" : "Knowledge Check"}
          </h2>
          <p className="text-sm font-medium text-slate-800">{kc.question}</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            {kc.options.map((opt, idx) => (
              <button
                key={idx}
                onClick={() => {
                  setSelectedOption(idx);
                  setChecked(true);
                }}
                className={`rounded-xl border px-4 py-2.5 text-left text-xs font-medium transition ${
                  selectedOption === idx
                    ? checked && idx === kc.answerIndex
                      ? "border-emerald-400 bg-emerald-500/20 text-emerald-800"
                      : checked
                      ? "border-rose-400 bg-rose-500/20 text-rose-800"
                      : "border-blue-500 bg-blue-50 text-slate-900"
                    : "border-slate-300 bg-slate-50 text-slate-700 hover:border-slate-500"
                }`}
              >
                {opt}
              </button>
            ))}
          </div>
          {checked && (
            <div
              className={`rounded-xl border p-3 text-xs ${
                isCorrect
                  ? "border-emerald-500/40 bg-emerald-500/10 text-emerald-700"
                  : "border-rose-500/40 bg-rose-500/10 text-rose-700"
              }`}
            >
              <strong>{isCorrect ? (lang === "bn" ? "সঠিক!" : "Correct!") : lang === "bn" ? "আবার চেষ্টা করো!" : "Try again!"}</strong>{" "}
              {kc.explanation}
            </div>
          )}
        </section>
      )}

      {/* Summary & Complete */}
      <section className="rounded-2xl border border-slate-200 bg-slate-50 p-6 space-y-4">
        <div className="text-xs text-slate-600 uppercase font-bold">
          {lang === "bn" ? "সারসংক্ষেপ" : "Lesson Summary"}
        </div>
        <p className="text-sm text-slate-800">{content.summary}</p>

        {xpBanner && (
          <div className="rounded-xl border border-emerald-500/40 bg-emerald-500/10 p-3 text-xs font-bold text-emerald-700">
            {xpBanner}
          </div>
        )}

        <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
          <button
            onClick={handleComplete}
            disabled={saving}
            className={`inline-flex items-center gap-2 rounded-xl px-5 py-2.5 text-sm font-bold transition ${
              completed
                ? "border border-emerald-500/40 bg-emerald-500/15 text-emerald-700"
                : "bg-blue-600 text-white hover:bg-blue-700"
            }`}
          >
            <CheckCircle2 className="h-4 w-4" />
            {completed
              ? lang === "bn"
                ? "লেসন সম্পন্ন হয়েছে"
                : "Lesson Completed"
              : saving
              ? lang === "bn"
                ? "সেভ হচ্ছে..."
                : "Saving..."
              : lang === "bn"
              ? `সম্পন্ন করে +${xpReward} XP নিন`
              : `Complete & Claim +${xpReward} XP`}
          </button>

          {nextSlug ? (
            <Link
              href={`/quest/${nextSlug}`}
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-xs font-semibold text-slate-900 hover:border-blue-400"
            >
              {lang === "bn" ? "পরবর্তী লেসন" : "Next Lesson"}
              <ArrowRight className="h-4 w-4" />
            </Link>
          ) : (
            <Link
              href="/challenges"
              className="inline-flex items-center gap-1.5 rounded-xl bg-amber-500 px-4 py-2.5 text-xs font-bold text-white hover:bg-amber-400"
            >
              {lang === "bn" ? "ফাইনাল কুইজ খেলুন" : "Take Final Assessment"}
              <ArrowRight className="h-4 w-4" />
            </Link>
          )}
        </div>
      </section>
    </main>
  );
}
