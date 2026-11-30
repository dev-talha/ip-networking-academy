import { prisma } from "@/lib/prisma";

export async function awardXpAndCheckAchievements(userId: string, xpToAdd: number, action: string, entity?: string, entityId?: string) {
  if (xpToAdd <= 0) return;

  const user = await prisma.user.update({
    where: { id: userId },
    data: {
      xp: { increment: xpToAdd },
    },
    select: { id: true, xp: true, currentLevel: true },
  });

  const computedLevel = Math.min(10, Math.max(1, Math.floor(user.xp / 100) + 1));
  if (computedLevel > user.currentLevel) {
    await prisma.user.update({
      where: { id: userId },
      data: { currentLevel: computedLevel },
    });
  }

  // Update daily streak
  const streak = await prisma.learningStreak.findUnique({ where: { userId } });
  const now = new Date();
  if (streak) {
    const diffHours = (now.getTime() - streak.lastActivityDate.getTime()) / (1000 * 3600);
    let nextStreak = streak.currentStreak;
    if (diffHours >= 20 && diffHours <= 48) nextStreak += 1;
    else if (diffHours > 48) nextStreak = 1;
    await prisma.learningStreak.update({
      where: { userId },
      data: {
        currentStreak: nextStreak,
        longestStreak: Math.max(streak.longestStreak, nextStreak),
        lastActivityDate: now,
      },
    });
  }

  await prisma.activityLog.create({
    data: { userId, action, entity, entityId, xpDelta: xpToAdd },
  });

  // Check achievements
  const [achievements, earned, completedCount] = await Promise.all([
    prisma.achievement.findMany(),
    prisma.userAchievement.findMany({ where: { userId }, select: { achievementId: true } }),
    prisma.lessonProgress.count({ where: { userId, status: "completed" } }),
  ]);

  const earnedSet = new Set(earned.map((e) => e.achievementId));
  for (const ach of achievements) {
    if (earnedSet.has(ach.id)) continue;
    const crit = ach.criteria as any;
    let qualifies = false;
    if (crit?.type === "lessons_completed" && completedCount >= (crit.count || 1)) {
      qualifies = true;
    } else if (crit?.type === "xp_min" && user.xp >= (crit.xp || 0)) {
      qualifies = true;
    }
    if (qualifies) {
      await prisma.userAchievement.create({
        data: { userId, achievementId: ach.id },
      });
    }
  }
}
