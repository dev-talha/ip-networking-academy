import { prisma } from "@/lib/prisma";
import { QuizRunnerClient } from "@/components/QuizRunnerClient";

export const dynamic = "force-dynamic";

export default async function ChallengesPage() {
  const quiz = await prisma.quiz.findFirst({
    where: { isPublished: true },
    include: {
      questions: {
        orderBy: { orderIndex: "asc" },
        include: { options: { orderBy: { orderIndex: "asc" } } },
      },
    },
  });

  return (
    <main className="mx-auto max-w-4xl px-4 py-8 space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">Quiz &amp; Assessment Center</h1>
        <p className="text-xs text-slate-600 mt-1">
          Test your IPv4, Subnetting, IPv6, DNS &amp; ISP knowledge to earn XP and your Certificate.
        </p>
      </div>

      {quiz ? (
        <QuizRunnerClient
          quizId={quiz.id}
          titleBn={quiz.titleBn}
          titleEn={quiz.titleEn}
          timeLimitSec={quiz.timeLimitSec}
          questions={quiz.questions}
        />
      ) : (
        <div className="rounded-xl border border-slate-200 bg-white p-6 text-sm text-slate-600">
          No active quizzes published yet.
        </div>
      )}
    </main>
  );
}
