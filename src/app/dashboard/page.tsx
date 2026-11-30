import { redirect } from "next/navigation";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { DashboardClient } from "@/components/DashboardClient";

export const dynamic = "force-dynamic";

export default async function DashboardPage() {
  const session = await auth();
  const userId = (session?.user as any)?.id as string | undefined;
  if (!userId) redirect("/login");

  const [user, completedProgress, allLessons, streak, badges, certs, quizzes, recentLogs] =
    await Promise.all([
      prisma.user.findUnique({ where: { id: userId } }),
      prisma.lessonProgress.findMany({ where: { userId, status: "completed" }, select: { lessonId: true } }),
      prisma.lesson.findMany({
        where: { isPublished: true },
        include: { translations: true, module: { include: { course: true } } },
        orderBy: [{ module: { course: { levelNumber: "asc" } } }, { orderIndex: "asc" }],
      }),
      prisma.learningStreak.findUnique({ where: { userId } }),
      prisma.userAchievement.findMany({ where: { userId }, include: { achievement: true } }),
      prisma.certificate.findMany({ where: { userId } }),
      prisma.quizAttempt.findMany({ where: { userId }, orderBy: { createdAt: "desc" }, take: 5, include: { quiz: true } }),
      prisma.activityLog.findMany({ where: { userId }, orderBy: { createdAt: "desc" }, take: 6 }),
    ]);

  const completedSet = new Set(completedProgress.map((p) => p.lessonId));
  const nextRaw = allLessons.find((l) => !completedSet.has(l.id)) || allLessons[0] || null;
  const nextLesson = nextRaw
    ? {
        slug: nextRaw.slug,
        titleBn: nextRaw.translations.find((t) => t.lang === "bn")?.title || nextRaw.slug,
        titleEn: nextRaw.translations.find((t) => t.lang === "en")?.title || nextRaw.slug,
      }
    : null;

  return (
    <DashboardClient
      userName={user?.name || "Student"}
      xp={user?.xp ?? 0}
      currentLevel={user?.currentLevel ?? 1}
      completedLessons={completedSet.size}
      totalLessons={allLessons.length}
      streakDays={streak?.currentStreak ?? 1}
      nextLesson={nextLesson}
      badges={badges.map((b) => ({
        id: b.id,
        titleBn: b.achievement.titleBn,
        titleEn: b.achievement.titleEn,
      }))}
      certs={certs.map((c) => ({
        id: c.id,
        titleBn: c.titleBn,
        titleEn: c.titleEn,
        code: c.certificateCode,
      }))}
      quizzes={quizzes.map((q) => ({
        id: q.id,
        titleBn: q.quiz.titleBn,
        titleEn: q.quiz.titleEn,
        percentage: q.percentage,
        passed: q.passed,
      }))}
      recentLogs={recentLogs.map((l) => ({
        id: l.id,
        action: l.action,
        xpDelta: l.xpDelta,
      }))}
    />
  );
}
