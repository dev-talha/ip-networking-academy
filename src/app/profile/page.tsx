import { redirect } from "next/navigation";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export const dynamic = "force-dynamic";

export default async function ProfilePage() {
  const session = await auth();
  const userId = (session?.user as any)?.id as string | undefined;
  if (!userId) redirect("/login");

  const user = await prisma.user.findUnique({
    where: { id: userId },
    include: { profile: true },
  });

  return (
    <main className="mx-auto max-w-2xl px-4 py-8 space-y-6">
      <h1 className="text-2xl font-bold text-slate-900">Profile &amp; Account Settings</h1>
      <div className="rounded-2xl border border-slate-200 bg-white p-6 space-y-3 text-sm">
        <div className="flex justify-between border-b border-slate-200 pb-2">
          <span className="text-slate-600">Name</span>
          <span className="font-semibold text-slate-900">{user?.name}</span>
        </div>
        <div className="flex justify-between border-b border-slate-200 pb-2">
          <span className="text-slate-600">Email</span>
          <span className="font-mono text-blue-700">{user?.email}</span>
        </div>
        <div className="flex justify-between border-b border-slate-200 pb-2">
          <span className="text-slate-600">Role</span>
          <span className="font-mono text-emerald-700">{user?.role}</span>
        </div>
        <div className="flex justify-between border-b border-slate-200 pb-2">
          <span className="text-slate-600">Country</span>
          <span className="text-slate-900">{user?.profile?.country || "Bangladesh"}</span>
        </div>
        <div className="flex justify-between">
          <span className="text-slate-600">Experience Level</span>
          <span className="text-slate-900 capitalize">{user?.profile?.experienceLevel || "beginner"}</span>
        </div>
      </div>
    </main>
  );
}
