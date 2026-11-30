"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { useLanguage } from "@/components/LanguageProvider";
import { CheckCircle2, Home, Lightbulb, Send, Sparkles, Cpu } from "lucide-react";

export function ZeroBasicsGame({ onSolve }: { onSolve?: (xp: number) => void }) {
  const { lang } = useLanguage();
  const [tab, setTab] = useState<"bit" | "fourbit" | "address">("bit");

  // Part 1: Single Light Switch = 1 Bit
  const [lightOn, setLightOn] = useState(false);

  // Part 2: 4-Bit Pattern Game (make 5, 9, 12, 15)
  const [fourBits, setFourBits] = useState([0, 1, 0, 1]);
  const weights = [8, 4, 2, 1];
  const fourVal = fourBits.reduce((s, b, i) => s + (b ? weights[i] : 0), 0);
  const [fourTarget, setFourTarget] = useState(10);
  const [fourSolved, setFourSolved] = useState(false);

  // Part 3: Postal Address = IP Address
  const [receiverAddr, setReceiverAddr] = useState("");
  const [sentResult, setSentResult] = useState<"idle" | "ok" | "err">("idle");

  const toggleFourBit = (idx: number) => {
    const next = [...fourBits];
    next[idx] = next[idx] ? 0 : 1;
    setFourBits(next);
    const val = next.reduce((s, b, i) => s + (b ? weights[i] : 0), 0);
    if (val === fourTarget) {
      setFourSolved(true);
      onSolve?.(15);
    } else {
      setFourSolved(false);
    }
  };

  const sendLetter = () => {
    if (receiverAddr.trim() === "10.0.0.2") {
      setSentResult("ok");
      onSolve?.(15);
    } else {
      setSentResult("err");
    }
  };

  return (
    <div className="rounded-2xl border border-blue-200 bg-white p-4 sm:p-6 space-y-5 shadow-sm">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-blue-600">
            <Sparkles className="h-3.5 w-3.5" />
            {lang === "bn" ? "একদম সহজ হাতে-কলমে খেলা (Zero Basics)" : "Super Simple Starter Games"}
          </span>
          <h3 className="text-base sm:text-lg font-bold text-slate-900 mt-0.5">
            {tab === "bit"
              ? lang === "bn"
                ? "খেলা ১: ১টি লাইটের সুইচ = ১ Bit (0 এবং 1)"
                : "Game 1: 1 Light Switch = 1 Bit (0 & 1)"
              : tab === "fourbit"
              ? lang === "bn"
                ? "খেলা ২: ৪টি সুইচ মিলিয়ে সংখ্যা বানাই"
                : "Game 2: Combine 4 Switches to Make Numbers"
              : lang === "bn"
              ? "খেলা ৩: বাড়ির ঠিকানা বনাম IP Address"
              : "Game 3: House Address vs IP Address"}
          </h3>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {(
            [
              ["bit", lang === "bn" ? "১. ১-বিট সুইচ" : "1. 1-Bit"],
              ["fourbit", lang === "bn" ? "২. ৪-বিট গেম" : "2. 4-Bit"],
              ["address", lang === "bn" ? "৩. ঠিকানা (IP)" : "3. Address"],
            ] as const
          ).map(([id, label]) => (
            <button
              key={id}
              onClick={() => setTab(id)}
              className={`rounded-xl px-3 py-1.5 text-xs font-semibold transition ${
                tab === id
                  ? "bg-blue-600 text-white shadow-sm"
                  : "border border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100"
              }`}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      {tab === "bit" && (
        <div className="rounded-xl border border-slate-200 bg-slate-50 p-5 sm:p-6 flex flex-col items-center text-center space-y-4">
          <motion.div
            animate={{ scale: lightOn ? 1.08 : 1 }}
            className={`flex h-20 w-20 items-center justify-center rounded-full border-2 transition ${
              lightOn
                ? "border-amber-400 bg-amber-100 text-amber-500 shadow-lg shadow-amber-200"
                : "border-slate-300 bg-white text-slate-400"
            }`}
          >
            <Lightbulb className="h-10 w-10" />
          </motion.div>

          <div className="space-y-1.5 max-w-lg">
            <div className="text-2xl font-mono font-extrabold text-slate-900">
              {lightOn ? "1 (সুইচ ON / বিদ্যুৎ আছে)" : "0 (সুইচ OFF / বিদ্যুৎ নেই)"}
            </div>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              {lang === "bn"
                ? "কম্পিউটারের প্রসেসরের ভেতর কোনো বাংলা বা ইংরেজি অক্ষর থাকে না। সেখানে থাকে কোটি কোটি ক্ষুদ্র সুইচ। সুইচ বন্ধ থাকলে কম্পিউটার সেটাকে 0 ধরে, আর চালু থাকলে 1 ধরে। এই একটি 0 বা 1-কেই বলে ১টি Bit!"
                : "Inside a computer processor there are billions of tiny switches. OFF = 0, ON = 1. Each single 0 or 1 is called 1 Bit!"}
            </p>
          </div>

          <button
            onClick={() => setLightOn(!lightOn)}
            className={`rounded-xl px-6 py-2.5 text-sm font-bold transition shadow-sm ${
              lightOn ? "bg-slate-800 text-white hover:bg-slate-700" : "bg-amber-500 text-white hover:bg-amber-600"
            }`}
          >
            {lightOn
              ? lang === "bn"
                ? "সুইচ OFF করো (0 বানাও)"
                : "Turn OFF (0)"
              : lang === "bn"
              ? "সুইচ ON করো (1 বানাও)"
              : "Turn ON (1)"}
          </button>
        </div>
      )}

      {tab === "fourbit" && (
        <div className="rounded-xl border border-slate-200 bg-slate-50 p-5 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2 text-xs sm:text-sm font-semibold text-slate-800">
              <Cpu className="h-4 w-4 text-blue-600" />
              <span>
                {lang === "bn"
                  ? `লক্ষ্য: ৪টি সুইচ অন-অফ করে ${fourTarget} বানাও!`
                  : `Target: Flip the 4 switches to make ${fourTarget}!`}
              </span>
            </div>
            <div className="flex gap-1.5">
              {[5, 10, 12, 15].map((n) => (
                <button
                  key={n}
                  onClick={() => {
                    setFourTarget(n);
                    setFourSolved(false);
                  }}
                  className={`rounded-lg px-2.5 py-1 text-xs font-mono font-bold ${
                    fourTarget === n ? "bg-blue-600 text-white" : "bg-white border border-slate-200 text-slate-700"
                  }`}
                >
                  {n}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-4 gap-2.5">
            {fourBits.map((b, i) => (
              <button
                key={i}
                onClick={() => toggleFourBit(i)}
                className={`rounded-xl border p-3 flex flex-col items-center transition ${
                  b === 1
                    ? "border-blue-500 bg-blue-50 shadow-sm"
                    : "border-slate-200 bg-white hover:border-slate-300"
                }`}
              >
                <span className="text-[11px] font-bold text-blue-600 mb-1">মান = {weights[i]}</span>
                <span
                  className={`h-9 w-9 rounded-lg flex items-center justify-center font-mono text-lg font-extrabold ${
                    b === 1 ? "bg-blue-600 text-white" : "bg-slate-100 text-slate-500"
                  }`}
                >
                  {b}
                </span>
              </button>
            ))}
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-200 bg-white p-3.5 text-xs sm:text-sm">
            <span>
              {lang === "bn" ? "তোমার বাইনারি:" : "Binary:"}{" "}
              <strong className="font-mono text-blue-700">{fourBits.join("")}</strong>
            </span>
            <span>
              {lang === "bn" ? "মোট যোগফল:" : "Sum:"}{" "}
              <strong className={`font-mono text-lg ${fourSolved ? "text-emerald-600" : "text-slate-900"}`}>
                {fourVal}
              </strong>{" "}
              / {fourTarget}
            </span>
          </div>

          {fourSolved && (
            <div className="flex items-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50 p-3 text-xs font-semibold text-emerald-700">
              <CheckCircle2 className="h-4 w-4 shrink-0" />
              <span>
                {lang === "bn"
                  ? `দারুণ! তুমি ৪টি Bit দিয়ে ${fourTarget} বানিয়ে ফেলেছো (+15 XP)!`
                  : `Awesome! You built ${fourTarget} with 4 Bits (+15 XP)!`}
              </span>
            </div>
          )}
        </div>
      )}

      {tab === "address" && (
        <div className="rounded-xl border border-slate-200 bg-slate-50 p-5 space-y-4">
          <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
            {lang === "bn"
              ? "পোস্টম্যানকে চিঠি দিতে হলে যেমন বাসার নম্বর ও রোড নম্বর লিখতে হয়, তেমনি নেটওয়ার্কে মেসেজ পাঠাতে কম্পিউটারের IP নম্বর লিখতে হয়।"
              : "Just like a postman needs a house number, a network needs an IP number to deliver your message."}
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
            <div className="rounded-xl border border-slate-200 bg-white p-4 flex items-center gap-3">
              <Home className="h-8 w-8 text-blue-600 shrink-0" />
              <div>
                <div className="font-bold text-slate-900">{lang === "bn" ? "রহিমের বাসা (প্রেরক)" : "Rahim's House (Sender)"}</div>
                <div className="font-mono text-blue-600 font-semibold">IP: 10.0.0.1</div>
              </div>
            </div>
            <div className="rounded-xl border border-slate-200 bg-white p-4 flex items-center gap-3">
              <Home className="h-8 w-8 text-emerald-600 shrink-0" />
              <div>
                <div className="font-bold text-slate-900">{lang === "bn" ? "করিমের বাসা (প্রাপক)" : "Karim's House (Receiver)"}</div>
                <div className="font-mono text-emerald-600 font-semibold">IP: 10.0.0.2</div>
              </div>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-2">
            <input
              type="text"
              value={receiverAddr}
              onChange={(e) => setReceiverAddr(e.target.value)}
              placeholder={lang === "bn" ? "করিমের IP (10.0.0.2) লিখে পাঠাও..." : "Type Karim's IP (10.0.0.2)..."}
              className="flex-1 rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 font-mono text-xs text-slate-900"
            />
            <button
              onClick={sendLetter}
              className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-blue-600 px-5 py-2.5 text-xs font-bold text-white hover:bg-blue-700"
            >
              <Send className="h-3.5 w-3.5" />
              {lang === "bn" ? "মেসেজ পাঠাও" : "Send Message"}
            </button>
          </div>

          {sentResult === "ok" && (
            <div className="flex items-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50 p-3 text-xs font-semibold text-emerald-700">
              <CheckCircle2 className="h-4 w-4" />
              <span>
                {lang === "bn"
                  ? "সঠিক ঠিকানায় (10.0.0.2) চিঠি পৌঁছে গেছে! এই ডিজিটাল ঠিকানাই হলো IP Address। (+15 XP)"
                  : "Delivered to 10.0.0.2! That digital address is the IP Address. (+15 XP)"}
              </span>
            </div>
          )}
          {sentResult === "err" && (
            <div className="rounded-xl border border-rose-200 bg-rose-50 p-3 text-xs text-rose-700">
              {lang === "bn"
                ? "ঠিকানা ভুল হয়েছে! করিমের IP (10.0.0.2) লিখে আবার পাঠাও।"
                : "Wrong IP! Enter 10.0.0.2 to deliver to Karim."}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
