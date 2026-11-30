import { redirect } from "next/navigation";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { AdminCmsClient } from "@/components/AdminCmsClient";

export const dynamic = "force-dynamic";

export default async function AdminPage() {
  const session = await auth();
  const role = (session?.user as any)?.role;
  if (role !== "ADMIN" && role !== "INSTRUCTOR") {
    redirect("/dashboard");
  }

  const [totalStudents, totalProgress, quizAgg, courses, lessons, users] = await Promise.all([
    prisma.user.count({ where: { role: "STUDENT" } }),
    prisma.lessonProgress.count({ where: { status: "completed" } }),
    prisma.quizAttempt.aggregate({ _avg: { percentage: true }, _count: true }),
    prisma.course.findMany({ orderBy: { levelNumber: "asc" }, select: { id: true, titleEn: true, levelNumber: true } }),
    prisma.lesson.findMany({
      include: {
        translations: true,
        module: { include: { course: { select: { id: true, levelNumber: true } } } },
      },
      orderBy: [{ module: { course: { levelNumber: "asc" } } }, { orderIndex: "asc" }],
    }),
    prisma.user.findMany({
      orderBy: { createdAt: "desc" },
      select: { id: true, name: true, email: true, role: true, xp: true, currentLevel: true, createdAt: true },
    }),
  ]);

  return (
    <main className="mx-auto max-w-6xl px-4 py-8 space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">Admin Dashboard &amp; CMS</h1>
        <p className="text-xs text-slate-500 mt-0.5">Manage courses, bilingual lessons, students, and analytics</p>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
          <div className="text-xs font-medium text-slate-500">Total Students</div>
          <div className="text-2xl font-extrabold text-blue-600 mt-1">{totalStudents}</div>
        </div>
        <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
          <div className="text-xs font-medium text-slate-500">Lessons Completed</div>
          <div className="text-2xl font-extrabold text-emerald-600 mt-1">{totalProgress}</div>
        </div>
        <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
          <div className="text-xs font-medium text-slate-500">Quiz Attempts</div>
          <div className="text-2xl font-extrabold text-amber-600 mt-1">{quizAgg._count}</div>
        </div>
        <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
          <div className="text-xs font-medium text-slate-500">Avg Quiz Score</div>
          <div className="text-2xl font-extrabold text-slate-900 mt-1">{Math.round(quizAgg._avg.percentage || 0)}%</div>
        </div>
      </div>

      <AdminCmsClient
        courses={courses}
        lessons={lessons.map((l) => ({
          id: l.id,
          slug: l.slug,
          isPublished: l.isPublished,
          titleEn: l.translations.find((t) => t.lang === "en")?.title || l.slug,
          titleBn: l.translations.find((t) => t.lang === "bn")?.title || l.slug,
          levelNumber: l.module.course.levelNumber,
          courseId: l.module.course.id,
          xpReward: l.xpReward,
        }))}
        users={users.map((u) => ({
          ...u,
          createdAt: u.createdAt.toISOString(),
        }))}
      />
    </main>
  );
}
