"use client";

import Link from "next/link";
import { useLanguage } from "./LanguageProvider";
import { CheckCircle2, Lock, Play, Sparkles } from "lucide-react";

interface LessonSummary {
  id: string;
  slug: string;
  xpReward: number;
  estimatedMins: number;
  titleBn: string;
  titleEn: string;
  completed: boolean;
}

interface CourseItem {
  id: string;
  levelNumber: number;
  slug: string;
  titleBn: string;
  titleEn: string;
  descBn: string;
  descEn: string;
  xpReward: number;
  unlocked: boolean;
  lessons: LessonSummary[];
}

export function QuestMapClient({ courses }: { courses: CourseItem[] }) {
  const { lang } = useLanguage();

  return (
    <main className="mx-auto max-w-5xl px-4 py-8 space-y-8">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-blue-600">
            <Sparkles className="h-3.5 w-3.5" />
            {lang === "bn" ? "ধাপে ধাপে শেখার মিশন" : "Step-by-Step Adventure Map"}
          </span>
          <h1 className="text-2xl md:text-3xl font-bold text-slate-900 mt-1">
            {lang === "bn" ? "IP নেটওয়ার্কিং কোয়েস্ট ম্যাপ" : "IP Networking Quest Map"}
          </h1>
          <p className="text-sm text-slate-600 mt-1">
            {lang === "bn"
              ? "একটি লেভেলের লেসনগুলো শেষ করলে পরের লেভেল আনলক হবে"
              : "Complete lessons in each level to unlock the next challenge"}
          </p>
        </div>
      </div>

      <div className="space-y-4">
        {courses.map((course) => {
          const completedCount = course.lessons.filter((l) => l.completed).length;
          const allDone = course.lessons.length > 0 && completedCount === course.lessons.length;

          return (
            <div
              key={course.id}
              className={`rounded-2xl border p-6 transition ${
                course.unlocked
                  ? allDone
                    ? "border-emerald-500/40 bg-white shadow-sm"
                    : "border-blue-200 bg-white shadow-sm"
                  : "border-slate-200 bg-slate-100/80 opacity-75"
              }`}
            >
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div className="space-y-1 max-w-2xl">
                  <div className="flex items-center gap-2">
                    <span className="rounded-md bg-blue-50 px-2.5 py-0.5 font-mono text-xs font-bold text-blue-700">
                      LEVEL {String(course.levelNumber).padStart(2, "0")}
                    </span>
                    {allDone && (
                      <span className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-400">
                        <CheckCircle2 className="h-3.5 w-3.5" />
                        {lang === "bn" ? "সম্পন্ন" : "Completed"}
                      </span>
                    )}
                    {!course.unlocked && (
                      <span className="inline-flex items-center gap-1 text-xs font-semibold text-slate-600">
                        <Lock className="h-3.5 w-3.5" />
                        {lang === "bn" ? "আগের লেভেল শেষ করো" : "Complete previous level"}
                      </span>
                    )}
                  </div>
                  <h2 className="text-lg font-bold text-slate-900">
                    {lang === "bn" ? course.titleBn : course.titleEn}
                  </h2>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    {lang === "bn" ? course.descBn : course.descEn}
                  </p>
                </div>

                <div className="text-right text-xs font-mono text-amber-700">
                  +{course.xpReward} XP
                </div>
              </div>

              {/* Lessons list */}
              <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-3">
                {course.lessons.map((lesson) => (
                  <div
                    key={lesson.id}
                    className="flex items-center justify-between gap-3 rounded-xl border border-slate-200 bg-slate-50 px-4 py-3"
                  >
                    <div className="min-w-0">
                      <div className="truncate text-sm font-semibold text-slate-900">
                        {lang === "bn" ? lesson.titleBn : lesson.titleEn}
                      </div>
                      <div className="text-[11px] text-slate-600">
                        {lesson.estimatedMins} {lang === "bn" ? "মিনিট" : "mins"} · +{lesson.xpReward} XP
                      </div>
                    </div>
                    {course.unlocked ? (
                      <Link
                        href={`/quest/${lesson.slug}`}
                        className={`inline-flex shrink-0 items-center gap-1 rounded-lg px-3 py-1.5 text-xs font-bold transition ${
                          lesson.completed
                            ? "border border-emerald-500/40 bg-emerald-500/10 text-emerald-700"
                            : "bg-blue-600 text-white hover:bg-blue-700"
                        }`}
                      >
                        <Play className="h-3 w-3 fill-current" />
                        {lesson.completed
                          ? lang === "bn"
                            ? "রিভিউ"
                            : "Review"
                          : lang === "bn"
                          ? "খেলো ও শিখো"
                          : "Play"}
                      </Link>
                    ) : (
                      <span className="inline-flex items-center gap-1 text-xs text-slate-500">
                        <Lock className="h-3.5 w-3.5" />
                      </span>
                    )}
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </main>
  );
}
