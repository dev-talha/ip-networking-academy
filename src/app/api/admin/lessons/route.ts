import { NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export async function POST(req: Request) {
  const session = await auth();
  const role = (session?.user as any)?.role;
  if (role !== "ADMIN" && role !== "INSTRUCTOR") {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }

  const body = await req.json();
  const courseId = String(body.courseId || "");
  const titleBn = String(body.titleBn || "").trim();
  const titleEn = String(body.titleEn || "").trim();
  const explanationBn = String(body.explanationBn || "").trim();
  const explanationEn = String(body.explanationEn || "").trim();

  if (!courseId || !titleBn || !titleEn) {
    return NextResponse.json({ error: "Course and titles are required" }, { status: 400 });
  }

  const mod = await prisma.module.findFirst({ where: { courseId } });
  if (!mod) {
    return NextResponse.json({ error: "Course module not found" }, { status: 404 });
  }

  const slug = `custom-${Date.now()}`;
  const lesson = await prisma.lesson.create({
    data: {
      moduleId: mod.id,
      slug,
      xpReward: 25,
      translations: {
        create: [
          {
            lang: "bn",
            title: titleBn,
            objectives: [titleBn],
            simpleExplanation: explanationBn || titleBn,
            visualExplanation: "",
            realWorldExample: "",
            stepByStepDemo: [],
            summary: explanationBn || titleBn,
          },
          {
            lang: "en",
            title: titleEn,
            objectives: [titleEn],
            simpleExplanation: explanationEn || titleEn,
            visualExplanation: "",
            realWorldExample: "",
            stepByStepDemo: [],
            summary: explanationEn || titleEn,
          },
        ],
      },
    },
  });

  return NextResponse.json({ ok: true, lesson }, { status: 201 });
}

export async function PATCH(req: Request) {
  const session = await auth();
  const role = (session?.user as any)?.role;
  if (role !== "ADMIN" && role !== "INSTRUCTOR") {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }
  const body = await req.json();
  const lessonId = String(body.lessonId || "");
  const isPublished = Boolean(body.isPublished);
  await prisma.lesson.update({ where: { id: lessonId }, data: { isPublished } });
  return NextResponse.json({ ok: true });
}
