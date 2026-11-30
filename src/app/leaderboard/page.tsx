import { prisma } from "@/lib/prisma";
import { Trophy, Zap } from "lucide-react";

export const dynamic = "force-dynamic";

export default async function LeaderboardPage() {
  const topUsers = await prisma.user.findMany({
    orderBy: { xp: "desc" },
    take: 20,
    select: {
      id: true,
      name: true,
      xp: true,
      currentLevel: true,
      profile: { select: { country: true } },
    },
  });

  return (
    <main className="mx-auto max-w-3xl px-4 py-8 space-y-6">
      <div className="flex items-center gap-3">
        <Trophy className="h-7 w-7 text-amber-400" />
        <div>
          <h1 className="text-2xl font-bold text-slate-900">লিডারবোর্ড (Leaderboard)</h1>
          <p className="text-xs text-slate-600">Top Networking Academy Learners by XP</p>
        </div>
      </div>

      <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white">
        <table className="w-full text-left text-sm">
          <thead className="bg-slate-50 text-xs text-slate-600">
            <tr>
              <th className="px-4 py-3">Rank</th>
              <th className="px-4 py-3">Student</th>
              <th className="px-4 py-3">Level</th>
              <th className="px-4 py-3 text-right">XP</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200">
            {topUsers.map((u, idx) => (
              <tr key={u.id} className="hover:bg-slate-50">
                <td className="px-4 py-3 font-mono font-bold text-blue-600">#{idx + 1}</td>
                <td className="px-4 py-3">
                  <div className="font-semibold text-slate-900">{u.name}</div>
                  <div className="text-[11px] text-slate-600">{u.profile?.country || "Bangladesh"}</div>
                </td>
                <td className="px-4 py-3 text-xs font-mono text-slate-700">Lv.{u.currentLevel}</td>
                <td className="px-4 py-3 text-right font-mono font-bold text-amber-700 inline-flex w-full justify-end items-center gap-1">
                  <Zap className="h-3.5 w-3.5 text-amber-400" /> {u.xp}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </main>
  );
}
