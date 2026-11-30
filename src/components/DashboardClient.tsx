"use client";

import Link from "next/link";
import { useLanguage } from "./LanguageProvider";
import { Award, BookOpen, Flame, Play, Sparkles, Terminal, Trophy, Zap } from "lucide-react";

interface DashboardProps {
  userName: string;
  xp: number;
  currentLevel: number;
  completedLessons: number;
  totalLessons: number;
  streakDays: number;
  nextLesson: { slug: string; titleBn: string; titleEn: string } | null;
  badges: Array<{ id: string; titleBn: string; titleEn: string }>;
  certs: Array<{ id: string; titleBn: string; titleEn: string; code: string }>;
  quizzes: Array<{ id: string; titleBn: string; titleEn: string; percentage: number; passed: boolean }>;
  recentLogs: Array<{ id: string; action: string; xpDelta: number }>;
}

export function DashboardClient(props: DashboardProps) {
  const { lang } = useLanguage();
  const pct = props.totalLessons > 0 ? Math.round((props.completedLessons / props.totalLessons) * 100) : 0;

  return (
    <main className="mx-auto max-w-6xl px-4 py-6 sm:py-8 space-y-6">
      {/* Welcome & Continue Hero */}
      <div className="rounded-3xl border border-blue-200 bg-gradient-to-br from-blue-50 via-white to-cyan-50 p-6 sm:p-8 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-5">
        <div className="space-y-1.5">
          <div className="inline-flex items-center gap-1.5 rounded-full bg-blue-100 px-3 py-0.5 text-xs font-semibold text-blue-700">
            <Sparkles className="h-3.5 w-3.5" />
            <span>{lang === "bn" ? `লেভেল ${props.currentLevel} এক্সপ্লোরার` : `Level ${props.currentLevel} Explorer`}</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
            {lang === "bn" ? `স্বাগতম, ${props.userName}!` : `Welcome back, ${props.userName}!`}
          </h1>
          <p className="text-xs sm:text-sm text-slate-600">
            {lang === "bn"
              ? `তুমি ইতিমধ্যে ${props.totalLessons}টি লেসনের মধ্যে ${props.completedLessons}টি (${pct}%) সম্পন্ন করেছো।`
              : `You have completed ${props.completedLessons} of ${props.totalLessons} lessons (${pct}%).`}
          </p>
        </div>

        <div className="flex flex-wrap gap-2.5">
          {props.nextLesson ? (
            <Link
              href={`/quest/${props.nextLesson.slug}`}
              className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-5 py-3 text-xs sm:text-sm font-bold text-white shadow-sm hover:bg-blue-700 transition"
            >
              <Play className="h-4 w-4 fill-current" />
              <span>
                {lang === "bn" ? "পরবর্তী লেসন শুরু করো" : "Continue Next Lesson"}
              </span>
            </Link>
          ) : (
            <Link
              href="/quest"
              className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-5 py-3 text-xs sm:text-sm font-bold text-white shadow-sm hover:bg-blue-700 transition"
            >
              <Play className="h-4 w-4 fill-current" />
              <span>{lang === "bn" ? "কোয়েস্ট ম্যাপ দেখুন" : "Open Quest Map"}</span>
            </Link>
          )}
          <Link
            href="/labs"
            className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-3 text-xs sm:text-sm font-semibold text-slate-700 hover:border-blue-400"
          >
            <Terminal className="h-4 w-4 text-blue-600" />
            <span>{lang === "bn" ? "ল্যাব ও গেমস" : "Play Labs"}</span>
          </Link>
        </div>
      </div>

      {/* Stat Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3.5 sm:gap-4">
        <div className="rounded-2xl border border-slate-200 bg-white p-4 sm:p-5 shadow-sm">
          <div className="flex items-center gap-2 text-xs font-medium text-slate-500">
            <Zap className="h-4 w-4 text-amber-500" />
            <span>{lang === "bn" ? "মোট পয়েন্ট (XP)" : "Total XP"}</span>
          </div>
          <div className="text-2xl sm:text-3xl font-extrabold text-amber-600 mt-1.5">{props.xp}</div>
        </div>
        <div className="rounded-2xl border border-slate-200 bg-white p-4 sm:p-5 shadow-sm">
          <div className="flex items-center gap-2 text-xs font-medium text-slate-500">
            <Flame className="h-4 w-4 text-orange-500" />
            <span>{lang === "bn" ? "লার্নিং স্ট্রিক" : "Learning Streak"}</span>
          </div>
          <div className="text-2xl sm:text-3xl font-extrabold text-orange-600 mt-1.5">
            {props.streakDays} {lang === "bn" ? "দিন" : "Days"}
          </div>
        </div>
        <div className="rounded-2xl border border-slate-200 bg-white p-4 sm:p-5 shadow-sm">
          <div className="flex items-center gap-2 text-xs font-medium text-slate-500">
            <BookOpen className="h-4 w-4 text-blue-600" />
            <span>{lang === "bn" ? "সম্পন্ন লেসন" : "Lessons Done"}</span>
          </div>
          <div className="text-2xl sm:text-3xl font-extrabold text-blue-600 mt-1.5">
            {props.completedLessons} / {props.totalLessons}
          </div>
        </div>
        <div className="rounded-2xl border border-slate-200 bg-white p-4 sm:p-5 shadow-sm">
          <div className="flex items-center gap-2 text-xs font-medium text-slate-500">
            <Trophy className="h-4 w-4 text-emerald-600" />
            <span>{lang === "bn" ? "অর্জিত ব্যাজ" : "Badges Earned"}</span>
          </div>
          <div className="text-2xl sm:text-3xl font-extrabold text-emerald-600 mt-1.5">{props.badges.length}</div>
        </div>
      </div>

      {/* Overall Progress */}
      <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm space-y-2.5">
        <div className="flex justify-between text-xs font-semibold text-slate-700">
          <span>{lang === "bn" ? "সামগ্রিক কোর্স প্রগ্রেস" : "Overall Course Progress"}</span>
          <span className="font-mono text-blue-600">{pct}%</span>
        </div>
        <div className="h-3.5 w-full rounded-full bg-slate-100 overflow-hidden border border-slate-200">
          <div
            style={{ width: `${pct}%` }}
            className="h-full bg-gradient-to-r from-blue-600 to-emerald-500 transition-all duration-300"
          />
        </div>
        {props.nextLesson && (
          <div className="text-xs text-slate-500 pt-1">
            {lang === "bn" ? "পরবর্তী সুপারিশ:" : "Recommended Next:"}{" "}
            <Link href={`/quest/${props.nextLesson.slug}`} className="font-semibold text-blue-600 hover:underline">
              {lang === "bn" ? props.nextLesson.titleBn : props.nextLesson.titleEn} →
            </Link>
          </div>
        )}
      </div>

      {/* Badges & Recent Activity */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm space-y-4">
          <h2 className="text-base font-bold text-slate-900 flex items-center gap-2">
            <Award className="h-4 w-4 text-amber-500" />
            <span>{lang === "bn" ? "ব্যাজ ও সার্টিফিকেট" : "Badges & Certificates"}</span>
          </h2>
          {props.badges.length === 0 ? (
            <p className="text-xs text-slate-500">
              {lang === "bn"
                ? "প্রথম লেসন বা মিনি-গেম শেষ করলেই ব্যাজ আনলক হবে!"
                : "Complete your first lesson or mini-game to unlock badges!"}
            </p>
          ) : (
            <div className="flex flex-wrap gap-2">
              {props.badges.map((b) => (
                <span key={b.id} className="rounded-xl border border-amber-200 bg-amber-50 px-3 py-1.5 text-xs font-semibold text-amber-800">
                  🏅 {lang === "bn" ? b.titleBn : b.titleEn}
                </span>
              ))}
            </div>
          )}
          {props.certs.map((c) => (
            <div key={c.id} className="rounded-xl border border-emerald-200 bg-emerald-50 p-3.5 text-xs text-emerald-900">
              <div className="font-bold">{lang === "bn" ? c.titleBn : c.titleEn}</div>
              <div className="font-mono text-[11px] text-emerald-700 mt-1">Certificate ID: {c.code}</div>
            </div>
          ))}
        </section>

        <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm space-y-3">
          <h2 className="text-base font-bold text-slate-900">
            {lang === "bn" ? "সাম্প্রতিক কুইজ ও অ্যাক্টিভিটি" : "Recent Quizzes & Activity"}
          </h2>
          {props.quizzes.length === 0 && props.recentLogs.length === 0 ? (
            <p className="text-xs text-slate-500">
              {lang === "bn"
                ? "এখনো কোনো অ্যাক্টিভিটি নেই। Quest Map থেকে খেলা ও শেখা শুরু করুন!"
                : "No activity yet. Start learning from the Quest Map!"}
            </p>
          ) : (
            <div className="space-y-2 text-xs">
              {props.quizzes.map((q) => (
                <div key={q.id} className="flex justify-between rounded-xl border border-slate-200 bg-slate-50 px-3 py-2">
                  <span className="font-medium text-slate-800">{lang === "bn" ? q.titleBn : q.titleEn}</span>
                  <span className={q.passed ? "text-emerald-600 font-bold" : "text-rose-600 font-semibold"}>
                    {q.percentage}% ({q.passed ? "Passed" : "Retry"})
                  </span>
                </div>
              ))}
              {props.recentLogs.map((l) => (
                <div key={l.id} className="flex justify-between rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-slate-600">
                  <span>{l.action}</span>
                  <span className="text-amber-600 font-mono font-bold">+{l.xpDelta} XP</span>
                </div>
              ))}
            </div>
          )}
        </section>
      </div>
    </main>
  );
}
