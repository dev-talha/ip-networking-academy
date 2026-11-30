import { NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { awardXpAndCheckAchievements } from "@/lib/gamification";

export async function POST(req: Request) {
  const session = await auth();
  const userId = (session?.user as any)?.id;
  if (!userId) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const body = await req.json();
  const lessonId = String(body.lessonId || "");
  const knowledgeCheckDone = Boolean(body.knowledgeCheckDone);
  const interactiveDone = Boolean(body.interactiveDone);

  const lesson = await prisma.lesson.findUnique({ where: { id: lessonId } });
  if (!lesson) {
    return NextResponse.json({ error: "Lesson not found" }, { status: 404 });
  }

  const existing = await prisma.lessonProgress.findUnique({
    where: { userId_lessonId: { userId, lessonId } },
  });

  const wasCompleted = existing?.status === "completed";

  await prisma.lessonProgress.upsert({
    where: { userId_lessonId: { userId, lessonId } },
    update: {
      status: "completed",
      knowledgeCheckDone: knowledgeCheckDone || existing?.knowledgeCheckDone || false,
      interactiveDone: interactiveDone || existing?.interactiveDone || false,
      completedAt: existing?.completedAt ?? new Date(),
    },
    create: {
      userId,
      lessonId,
      status: "completed",
      knowledgeCheckDone,
      interactiveDone,
      completedAt: new Date(),
    },
  });

  let xpAwarded = 0;
  if (!wasCompleted) {
    xpAwarded = lesson.xpReward;
    await awardXpAndCheckAchievements(userId, xpAwarded, "lesson_completed", "lesson", lesson.id);
  }

  return NextResponse.json({ ok: true, xpAwarded });
}
