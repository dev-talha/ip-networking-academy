import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { QuestMapClient } from "@/components/QuestMapClient";

export const dynamic = "force-dynamic";

export default async function QuestPage() {
  const session = await auth();
  const userId = (session?.user as any)?.id as string | undefined;
  const role = (session?.user as any)?.role as string | undefined;

  const courses = await prisma.course.findMany({
    where: { isPublished: true },
    orderBy: { levelNumber: "asc" },
    include: {
      modules: {
        orderBy: { orderIndex: "asc" },
        include: {
          lessons: {
            where: { isPublished: true },
            orderBy: { orderIndex: "asc" },
            include: { translations: true },
          },
        },
      },
    },
  });

  const progressRows = userId
    ? await prisma.lessonProgress.findMany({
        where: { userId, status: "completed" },
        select: { lessonId: true },
      })
    : [];
  const completedSet = new Set(progressRows.map((p) => p.lessonId));

  let prevLevelCompleted = true;
  const formatted = courses.map((c, idx) => {
    const lessons = c.modules.flatMap((m) =>
      m.lessons.map((l) => {
        const bn = l.translations.find((t) => t.lang === "bn");
        const en = l.translations.find((t) => t.lang === "en");
        return {
          id: l.id,
          slug: l.slug,
          xpReward: l.xpReward,
          estimatedMins: l.estimatedMins,
          titleBn: bn?.title || l.slug,
          titleEn: en?.title || l.slug,
          completed: completedSet.has(l.id),
        };
      })
    );

    const unlocked = idx <= 1 || role === "ADMIN" || role === "INSTRUCTOR" || prevLevelCompleted;
    prevLevelCompleted = lessons.length > 0 && lessons.every((l) => l.completed);

    return {
      id: c.id,
      levelNumber: c.levelNumber,
      slug: c.slug,
      titleBn: c.titleBn,
      titleEn: c.titleEn,
      descBn: c.descBn,
      descEn: c.descEn,
      xpReward: c.xpReward,
      unlocked,
      lessons,
    };
  });

  return <QuestMapClient courses={formatted} />;
}
