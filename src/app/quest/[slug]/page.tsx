import { notFound } from "next/navigation";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { LessonViewerClient } from "@/components/LessonViewerClient";

export const dynamic = "force-dynamic";

export default async function LessonPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const session = await auth();
  const userId = (session?.user as any)?.id as string | undefined;

  const lesson = await prisma.lesson.findUnique({
    where: { slug },
    include: {
      translations: true,
      module: { include: { course: true } },
    },
  });

  if (!lesson) return notFound();

  const allLessons = await prisma.lesson.findMany({
    where: { isPublished: true },
    include: { module: { include: { course: true } } },
    orderBy: [{ module: { course: { levelNumber: "asc" } } }, { orderIndex: "asc" }],
  });

  const idx = allLessons.findIndex((l) => l.id === lesson.id);
  const nextSlug = idx >= 0 && idx + 1 < allLessons.length ? allLessons[idx + 1].slug : null;

  const progress = userId
    ? await prisma.lessonProgress.findUnique({
        where: { userId_lessonId: { userId, lessonId: lesson.id } },
      })
    : null;

  const bnRaw = lesson.translations.find((t) => t.lang === "bn") || lesson.translations[0];
  const enRaw = lesson.translations.find((t) => t.lang === "en") || lesson.translations[0];

  const toBlock = (t: any) => ({
    lang: t.lang,
    title: t.title,
    objectives: (t.objectives as string[]) || [],
    simpleExplanation: t.simpleExplanation,
    visualExplanation: t.visualExplanation,
    realWorldExample: t.realWorldExample,
    stepByStepDemo: (t.stepByStepDemo as string[]) || [],
    summary: t.summary,
    knowledgeCheck: (t.knowledgeCheck as any) || null,
  });

  return (
    <LessonViewerClient
      lessonId={lesson.id}
      levelNumber={lesson.module.course.levelNumber}
      xpReward={lesson.xpReward}
      interactiveType={lesson.interactiveType}
      bn={toBlock(bnRaw)}
      en={toBlock(enRaw)}
      initiallyCompleted={progress?.status === "completed"}
      nextSlug={nextSlug}
      loggedIn={Boolean(userId)}
    />
  );
}
