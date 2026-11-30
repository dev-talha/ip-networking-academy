"use client";

import { useState, useEffect } from "react";
import { useLanguage } from "./LanguageProvider";
import { CheckCircle2, Clock, Trophy, XCircle } from "lucide-react";

interface OptionItem {
  id: string;
  labelBn: string;
  labelEn: string;
}

interface QuestionItem {
  id: string;
  promptBn: string;
  promptEn: string;
  options: OptionItem[];
}

export function QuizRunnerClient({
  quizId,
  titleBn,
  titleEn,
  timeLimitSec,
  questions,
}: {
  quizId: string;
  titleBn: string;
  titleEn: string;
  timeLimitSec: number;
  questions: QuestionItem[];
}) {
  const { lang } = useLanguage();
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [secondsLeft, setSecondsLeft] = useState(timeLimitSec);
  const [submitting, setSubmitting] = useState(false);
  const [result, setResult] = useState<any>(null);
  const [error, setError] = useState("");

  useEffect(() => {
    if (result || secondsLeft <= 0) return;
    const timer = setInterval(() => setSecondsLeft((s) => s - 1), 1000);
    return () => clearInterval(timer);
  }, [result, secondsLeft]);

  const submitQuiz = async () => {
    setSubmitting(true);
    setError("");
    try {
      const res = await fetch("/api/quiz/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          quizId,
          answers,
          timeTaken: timeLimitSec - secondsLeft,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Please login first to submit.");
      } else {
        setResult(data);
      }
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="rounded-2xl border border-slate-200 bg-white shadow-sm p-6 space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 pb-4">
        <div>
          <h2 className="text-xl font-bold text-slate-900">{lang === "bn" ? titleBn : titleEn}</h2>
          <p className="text-xs text-slate-600">
            {lang === "bn" ? `মোট প্রশ্ন: ${questions.length}টি` : `Total Questions: ${questions.length}`}
          </p>
        </div>
        <div className="inline-flex items-center gap-1.5 rounded-full border border-blue-200 bg-blue-50 px-3 py-1 font-mono text-xs text-blue-700">
          <Clock className="h-3.5 w-3.5" />
          <span>{Math.floor(secondsLeft / 60)}:{String(secondsLeft % 60).padStart(2, "0")}</span>
        </div>
      </div>

      {error && (
        <div className="rounded-xl border border-rose-500/40 bg-rose-500/10 p-3 text-xs text-rose-700">{error}</div>
      )}

      {result ? (
        <div className="space-y-4">
          <div
            className={`rounded-2xl border p-6 text-center space-y-2 ${
              result.passed
                ? "border-emerald-500/40 bg-emerald-500/10"
                : "border-amber-500/40 bg-amber-500/10"
            }`}
          >
            <Trophy className={`h-10 w-10 mx-auto ${result.passed ? "text-emerald-400" : "text-amber-400"}`} />
            <div className="text-2xl font-extrabold text-slate-900">
              {result.score} / {result.totalPoints} ({result.percentage}%)
            </div>
            <div className="text-sm text-slate-800">
              {result.passed
                ? lang === "bn"
                  ? `অভিনন্দন! আপনি পরীক্ষায় পাস করেছেন এবং +${result.xpEarned} XP পেয়েছেন!`
                  : `Congratulations! You passed and earned +${result.xpEarned} XP!`
                : lang === "bn"
                ? "পাস করতে কমপক্ষে ৭০% প্রয়োজন। আবার চেষ্টা করুন!"
                : "70% required to pass. Please try again!"}
            </div>
            {result.certificateCode && (
              <div className="mt-2 inline-block rounded-lg bg-slate-50 px-4 py-2 font-mono text-xs text-emerald-700 border border-emerald-500/30">
                Certificate Code: {result.certificateCode}
              </div>
            )}
          </div>

          <div className="space-y-2">
            {result.feedback.map((f: any, idx: number) => (
              <div key={f.questionId} className="rounded-xl border border-slate-200 bg-slate-50 p-3 text-xs flex items-start gap-2">
                {f.correct ? (
                  <CheckCircle2 className="h-4 w-4 text-emerald-400 shrink-0 mt-0.5" />
                ) : (
                  <XCircle className="h-4 w-4 text-rose-400 shrink-0 mt-0.5" />
                )}
                <div>
                  <div className="font-semibold text-slate-900">Q{idx + 1}: {f.correct ? "Correct" : "Incorrect"}</div>
                  <div className="text-slate-600 mt-0.5">{lang === "bn" ? f.explanationBn : f.explanationEn}</div>
                </div>
              </div>
            ))}
          </div>

          <button
            onClick={() => {
              setResult(null);
              setAnswers({});
              setSecondsLeft(timeLimitSec);
            }}
            className="rounded-xl bg-blue-600 px-4 py-2 text-xs font-bold text-white"
          >
            {lang === "bn" ? "আবার পরীক্ষা দিন" : "Retake Quiz"}
          </button>
        </div>
      ) : (
        <div className="space-y-5">
          {questions.map((q, idx) => (
            <div key={q.id} className="rounded-xl border border-slate-200 bg-slate-50 p-4 space-y-3">
              <div className="text-sm font-semibold text-slate-900">
                {idx + 1}. {lang === "bn" ? q.promptBn : q.promptEn}
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {q.options.map((opt) => (
                  <button
                    key={opt.id}
                    onClick={() => setAnswers({ ...answers, [q.id]: opt.id })}
                    className={`rounded-lg border px-3 py-2 text-left text-xs transition ${
                      answers[q.id] === opt.id
                        ? "border-blue-500 bg-blue-50 text-slate-900 font-semibold"
                        : "border-slate-200 bg-white text-slate-700 hover:border-slate-600"
                    }`}
                  >
                    {lang === "bn" ? opt.labelBn : opt.labelEn}
                  </button>
                ))}
              </div>
            </div>
          ))}

          <button
            onClick={submitQuiz}
            disabled={submitting}
            className="w-full rounded-xl bg-blue-600 py-3 text-sm font-bold text-white hover:bg-blue-700 disabled:opacity-50"
          >
            {submitting ? "Grading..." : lang === "bn" ? "পরীক্ষা জমা দিন" : "Submit Assessment"}
          </button>
        </div>
      )}
    </div>
  );
}
