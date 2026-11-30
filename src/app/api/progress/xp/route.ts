import { NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { awardXpAndCheckAchievements } from "@/lib/gamification";

export async function POST(req: Request) {
  const session = await auth();
  const userId = (session?.user as any)?.id;
  if (!userId) {
    return NextResponse.json({ ok: false }, { status: 401 });
  }

  const body = await req.json();
  const xp = Math.min(50, Math.max(5, Number(body.xp || 10)));
  const action = String(body.action || "mini_game_solved");

  await awardXpAndCheckAchievements(userId, xp, action, "lab", action);
  return NextResponse.json({ ok: true, xp });
}
