import { NextResponse } from "next/server";
import crypto from "crypto";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { awardXpAndCheckAchievements } from "@/lib/gamification";

export async function POST(req: Request) {
  const session = await auth();
  const userId = (session?.user as any)?.id;
  if (!userId) {
    return NextResponse.json({ error: "Please login to submit quiz" }, { status: 401 });
  }

  const body = await req.json();
  const quizId = String(body.quizId || "");
  const answers = (body.answers || {}) as Record<string, string>;
  const timeTaken = Number(body.timeTaken || 0);

  const quiz = await prisma.quiz.findUnique({
    where: { id: quizId },
    include: { questions: { include: { options: true } } },
  });

  if (!quiz) {
    return NextResponse.json({ error: "Quiz not found" }, { status: 404 });
  }

  let score = 0;
  const totalPoints = quiz.questions.length;
  const feedback: Array<{ questionId: string; correct: boolean; explanationBn: string; explanationEn: string }> = [];

  for (const q of quiz.questions) {
    const selectedOptionId = answers[q.id];
    const correctOpt = q.options.find((o) => o.isCorrect);
    const isCorrect = Boolean(correctOpt && selectedOptionId === correctOpt.id);
    if (isCorrect) score++;
    feedback.push({
      questionId: q.id,
      correct: isCorrect,
      explanationBn: q.explanationBn,
      explanationEn: q.explanationEn,
    });
  }

  const percentage = totalPoints > 0 ? Math.round((score / totalPoints) * 100) : 0;
  const passed = percentage >= quiz.passingScore;
  const xpEarned = passed ? quiz.xpReward : Math.round(score * 5);

  await prisma.quizAttempt.create({
    data: {
      userId,
      quizId: quiz.id,
      score,
      totalPoints,
      percentage,
      passed,
      answers,
      timeTaken,
      xpEarned,
    },
  });

  if (xpEarned > 0) {
    await awardXpAndCheckAchievements(userId, xpEarned, "quiz_attempt", "quiz", quiz.id);
  }

  let certificateCode: string | null = null;
  if (passed && quiz.isFinalExam) {
    const existingCert = await prisma.certificate.findFirst({ where: { userId } });
    if (!existingCert) {
      certificateCode = `IP-ACAD-${crypto.randomBytes(4).toString("hex").toUpperCase()}`;
      await prisma.certificate.create({
        data: {
          userId,
          certificateCode,
          titleBn: "IPv4 ও IPv6 নেটওয়ার্কিং একাডেমি সার্টিফিকেট",
          titleEn: "IPv4 & IPv6 Networking Academy Mastery Certificate",
        },
      });
    } else {
      certificateCode = existingCert.certificateCode;
    }
  }

  return NextResponse.json({
    ok: true,
    score,
    totalPoints,
    percentage,
    passed,
    xpEarned,
    certificateCode,
    feedback,
  });
}
