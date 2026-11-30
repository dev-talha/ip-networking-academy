"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { useLanguage } from "@/components/LanguageProvider";
import { t } from "@/lib/i18n";
import { Cpu, Globe, Layers, Play, Server, ShieldCheck, Sparkles, Terminal, Trophy, Zap } from "lucide-react";

export default function HomePage() {
  const { lang } = useLanguage();
  const dict = t(lang);

  const highlights = [
    {
      icon: Cpu,
      titleBn: "Bit-Flipper ও IPv4 গেম",
      titleEn: "Bit-Flipper & IPv4 Games",
      descBn: "0 ও 1 সুইচ টিপে বাইনারি, অক্টেট এবং Subnetting শিখুন খেলার ছলে।",
      descEn: "Flip 0 and 1 bits to master binary, octets, and subnetting visually.",
    },
    {
      icon: Layers,
      titleBn: "IPv6 /1 – /128 স্লাইডার",
      titleEn: "IPv6 /1 – /128 Slider",
      descBn: "/64 LAN, /127 P2P, /128 Host ও /118 পুল লাইভ ক্যালকুলেশনসহ দেখুন।",
      descEn: "Explore /64 LAN, /127 P2P, /128 host & /118 pools with instant math.",
    },
    {
      icon: Globe,
      titleBn: "ISP ও ইন্টারনেট সিমুলেটর",
      titleEn: "ISP & Internet Simulator",
      descBn: "IANA, APNIC, IIG, NTTN, NIX এবং হোম রাউটার নিজে কানেক্ট করে প্যাকেট পাঠান।",
      descEn: "Connect IANA, APNIC, IIG, NTTN, NIX & Home Routers and trace packets.",
    },
    {
      icon: Server,
      titleBn: "DNS ও KVM VPS ল্যাব",
      titleEn: "DNS & KVM VPS Lab",
      descBn: "KVM হাইপারভাইজার ও সিমুলেটেড টার্মিনালে (ping, dig, ip route) প্র্যাকটিস করুন।",
      descEn: "Practice KVM hypervisor IP allocation and simulated CLI troubleshooting.",
    },
  ];

  const levels = [
    { num: "01", bn: "নেটওয়ার্কিং ফান্ডামেন্টালস", en: "Networking Fundamentals" },
    { num: "02", bn: "IPv4 ফান্ডামেন্টালস", en: "IPv4 Fundamentals" },
    { num: "03", bn: "IPv4 সাবনেটিং মাস্টারি", en: "IPv4 Subnetting Mastery" },
    { num: "04", bn: "IPv6 ফান্ডামেন্টালস", en: "IPv6 Fundamentals" },
    { num: "05", bn: "গ্লোবাল IP ডিস্ট্রিবিউশন (IANA/APNIC)", en: "Internet Infrastructure & RIRs" },
    { num: "06", bn: "ISP ও বাংলাদেশ ইনফ্রাস্ট্রাকচার", en: "How ISPs Work (BTRC/IIG/NIX)" },
    { num: "07", bn: "হোম নেটওয়ার্কিং ও রিমোট অ্যাক্সেস", en: "Home Networking & Remote Access" },
    { num: "08", bn: "DNS ও ওয়েব হোস্টিং", en: "DNS & Web Hosting" },
    { num: "09", bn: "KVM VPS হোস্টিং নেটওয়ার্কিং", en: "VPS Hosting & KVM Networking" },
    { num: "10", bn: "প্রফেশনাল নেটওয়ার্ক ইঞ্জিনিয়ারিং", en: "Professional Network Engineering" },
  ];

  return (
    <main className="mx-auto max-w-7xl px-4 py-12 space-y-16">
      {/* Hero */}
      <section className="relative overflow-hidden rounded-3xl border border-blue-200 bg-gradient-to-br from-blue-50 via-white to-cyan-50 p-8 md:p-14 shadow-2xl">
        <div className="max-w-3xl space-y-6">
          <div className="inline-flex items-center gap-2 rounded-full border border-blue-200 bg-blue-50 px-3.5 py-1 text-xs font-semibold text-blue-700">
            <Sparkles className="h-3.5 w-3.5" />
            <span>{dict.hero.badge}</span>
          </div>

          <h1 className="text-3xl md:text-5xl font-extrabold tracking-tight text-slate-900 leading-tight">
            {dict.hero.title}
          </h1>

          <p className="text-base md:text-lg text-slate-700 leading-relaxed">
            {dict.hero.subtitle}
          </p>

          <div className="flex flex-wrap gap-3 pt-2">
            <Link
              href="/quest"
              className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-6 py-3 text-sm font-bold text-white shadow-lg shadow-cyan-500/25 hover:bg-blue-700 transition"
            >
              <Play className="h-4 w-4 fill-current" />
              {dict.hero.startQuest}
            </Link>
            <Link
              href="/labs"
              className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-6 py-3 text-sm font-semibold text-slate-900 hover:border-blue-400 transition"
            >
              <Terminal className="h-4 w-4 text-blue-600" />
              {dict.hero.exploreLabs}
            </Link>
          </div>

          <div className="flex flex-wrap items-center gap-6 pt-4 text-xs text-slate-600">
            <span className="flex items-center gap-1.5"><Zap className="h-4 w-4 text-amber-400" /> {lang === "bn" ? "XP, স্ট্রিক ও ব্যাজ" : "XP, Streaks & Badges"}</span>
            <span className="flex items-center gap-1.5"><Trophy className="h-4 w-4 text-emerald-400" /> {lang === "bn" ? "১০টি গেমিফাইড লেভেল" : "10 Gamified Levels"}</span>
            <span className="flex items-center gap-1.5"><ShieldCheck className="h-4 w-4 text-blue-600" /> {lang === "bn" ? "RFC-নির্ভুল সিমুলেশন" : "RFC-Accurate Simulators"}</span>
          </div>
        </div>
      </section>

      {/* Highlights */}
      <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
        {highlights.map((h, i) => {
          const Icon = h.icon;
          return (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
              className="rounded-2xl border border-slate-200 bg-white shadow-sm p-6 hover:border-blue-400 transition"
            >
              <div className="mb-4 inline-flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                <Icon className="h-5 w-5" />
              </div>
              <h3 className="text-base font-bold text-slate-900 mb-1.5">
                {lang === "bn" ? h.titleBn : h.titleEn}
              </h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                {lang === "bn" ? h.descBn : h.descEn}
              </p>
            </motion.div>
          );
        })}
      </section>

      {/* 10 Level Roadmap */}
      <section className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-bold text-slate-900">
              {lang === "bn" ? "শেখার ১০টি লেভেল (শূন্য থেকে প্রো)" : "10-Level Learning Quest"}
            </h2>
            <p className="text-sm text-slate-600">
              {lang === "bn"
                ? "প্রতিটি লেভেলে রয়েছে ভিজ্যুয়াল গেম, সিমুলেটর এবং প্র্যাকটিক্যাল চ্যালেঞ্জ"
                : "Each level unlocks visual mini-games, simulators, and practical challenges"}
            </p>
          </div>
          <Link href="/quest" className="text-xs font-semibold text-blue-600 hover:underline">
            {lang === "bn" ? "সম্পূর্ণ ম্যাপ দেখুন →" : "View Full Quest Map →"}
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3.5">
          {levels.map((lv) => (
            <Link
              key={lv.num}
              href="/quest"
              className="group rounded-xl border border-slate-200 bg-white shadow-sm p-4 hover:border-blue-400 hover:bg-blue-50/50 transition"
            >
              <div className="text-xs font-mono font-bold text-blue-600 mb-1">LEVEL {lv.num}</div>
              <div className="text-sm font-semibold text-slate-900 group-hover:text-slate-900">
                {lang === "bn" ? lv.bn : lv.en}
              </div>
            </Link>
          ))}
        </div>
      </section>
    </main>
  );
}
