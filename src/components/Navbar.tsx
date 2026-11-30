"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useSession, signOut } from "next-auth/react";
import { useLanguage } from "./LanguageProvider";
import { t } from "@/lib/i18n";
import { Globe, Network, Shield, Trophy, Zap, Menu, X, LogOut, User } from "lucide-react";
import { useState } from "react";

export function Navbar() {
  const { lang, toggleLang } = useLanguage();
  const dict = t(lang);
  const { data: session } = useSession();
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  const user = session?.user as any;
  const role = user?.role as string | undefined;

  const links = [
    { href: "/quest", label: dict.nav.questMap },
    { href: "/labs", label: dict.nav.labs },
    { href: "/tools", label: dict.nav.tools },
    { href: "/challenges", label: dict.nav.challenges },
    { href: "/leaderboard", label: dict.nav.leaderboard },
  ];

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200 bg-white/95 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-3">
        <Link href="/" className="flex items-center gap-2.5 shrink-0">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-blue-600 to-cyan-500 text-white shadow-sm">
            <Network className="h-5 w-5" />
          </div>
          <div>
            <div className="text-sm font-bold text-slate-900 leading-tight whitespace-nowrap">{dict.brand}</div>
            <div className="text-[11px] text-blue-600 font-medium leading-tight hidden xl:block whitespace-nowrap">{dict.brandSub}</div>
          </div>
        </Link>

        <nav className="hidden lg:flex items-center gap-1">
          {links.map((l) => {
            const active = pathname?.startsWith(l.href);
            return (
              <Link
                key={l.href}
                href={l.href}
                className={`whitespace-nowrap rounded-lg px-2.5 py-1.5 text-xs xl:text-sm font-medium transition ${
                  active
                    ? "bg-blue-50 text-blue-700 border border-blue-200"
                    : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"
                }`}
              >
                {l.label}
              </Link>
            );
          })}
          {user && (
            <Link
              href="/dashboard"
              className={`whitespace-nowrap rounded-lg px-2.5 py-1.5 text-xs xl:text-sm font-medium transition ${
                pathname?.startsWith("/dashboard")
                  ? "bg-blue-50 text-blue-700 border border-blue-200"
                  : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"
              }`}
            >
              {dict.nav.dashboard}
            </Link>
          )}
          {(role === "ADMIN" || role === "INSTRUCTOR") && (
            <Link
              href="/admin"
              className={`whitespace-nowrap rounded-lg px-2.5 py-1.5 text-xs xl:text-sm font-medium flex items-center gap-1 transition ${
                pathname?.startsWith("/admin")
                  ? "bg-emerald-50 text-emerald-700 border border-emerald-200"
                  : "text-emerald-700 hover:bg-emerald-50"
              }`}
            >
              <Shield className="h-3.5 w-3.5" />
              {dict.nav.admin}
            </Link>
          )}
        </nav>

        <div className="flex items-center gap-2 shrink-0">
          {user && (
            <div className="hidden sm:flex items-center gap-1.5 rounded-full border border-amber-200 bg-amber-50 px-2.5 py-1 text-xs font-semibold text-amber-700 whitespace-nowrap">
              <Zap className="h-3.5 w-3.5 text-amber-500" />
              <span>{user.xp ?? 0} XP</span>
              <span className="text-amber-300">|</span>
              <Trophy className="h-3.5 w-3.5 text-blue-600" />
              <span className="text-blue-700">Lv.{user.currentLevel ?? 1}</span>
            </div>
          )}

          <button
            onClick={toggleLang}
            className="flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-semibold text-slate-700 hover:border-blue-400 hover:text-blue-600 transition whitespace-nowrap"
            title="Switch Language"
          >
            <Globe className="h-3.5 w-3.5 text-blue-600" />
            <span>{lang === "bn" ? "বাংলা" : "EN"}</span>
          </button>

          {user ? (
            <div className="hidden sm:flex items-center gap-1.5">
              <Link
                href="/profile"
                className="flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-medium text-slate-700 hover:border-blue-400"
              >
                <User className="h-3.5 w-3.5 text-blue-600" />
                <span className="max-w-[90px] truncate">{user.name}</span>
              </Link>
              <button
                onClick={() => signOut({ callbackUrl: "/" })}
                className="rounded-lg border border-slate-200 p-1.5 text-slate-500 hover:border-rose-300 hover:text-rose-600 transition"
                title={dict.nav.logout}
              >
                <LogOut className="h-4 w-4" />
              </button>
            </div>
          ) : (
            <div className="hidden sm:flex items-center gap-2">
              <Link
                href="/login"
                className="rounded-lg px-3 py-1.5 text-xs font-semibold text-slate-700 hover:text-slate-900 whitespace-nowrap"
              >
                {dict.nav.login}
              </Link>
              <Link
                href="/register"
                className="rounded-lg bg-blue-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-blue-700 transition whitespace-nowrap"
              >
                {dict.nav.register}
              </Link>
            </div>
          )}

          <button
            onClick={() => setOpen(!open)}
            className="lg:hidden rounded-lg border border-slate-200 p-1.5 text-slate-700 hover:bg-slate-100"
            aria-label="Toggle Menu"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {open && (
        <div className="lg:hidden border-t border-slate-200 bg-white px-4 py-3 space-y-1.5 shadow-lg">
          {user && (
            <div className="flex items-center justify-between rounded-lg bg-amber-50 border border-amber-200 px-3 py-2 text-xs font-semibold text-amber-800 mb-2">
              <span>{user.name}</span>
              <span>{user.xp ?? 0} XP · Lv.{user.currentLevel ?? 1}</span>
            </div>
          )}
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className="block rounded-lg px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-100"
            >
              {l.label}
            </Link>
          ))}
          {user ? (
            <>
              <Link href="/dashboard" onClick={() => setOpen(false)} className="block rounded-lg px-3 py-2 text-sm font-medium text-blue-600 hover:bg-blue-50">
                {dict.nav.dashboard}
              </Link>
              {(role === "ADMIN" || role === "INSTRUCTOR") && (
                <Link href="/admin" onClick={() => setOpen(false)} className="block rounded-lg px-3 py-2 text-sm font-medium text-emerald-700 hover:bg-emerald-50">
                  {dict.nav.admin}
                </Link>
              )}
              <Link href="/profile" onClick={() => setOpen(false)} className="block rounded-lg px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-100">
                Profile
              </Link>
              <button
                onClick={() => signOut({ callbackUrl: "/" })}
                className="w-full text-left rounded-lg px-3 py-2 text-sm font-medium text-rose-600 hover:bg-rose-50"
              >
                {dict.nav.logout}
              </button>
            </>
          ) : (
            <div className="flex gap-2 pt-2">
              <Link href="/login" onClick={() => setOpen(false)} className="flex-1 text-center rounded-lg border border-slate-200 py-2 text-sm font-medium text-slate-700">
                {dict.nav.login}
              </Link>
              <Link href="/register" onClick={() => setOpen(false)} className="flex-1 text-center rounded-lg bg-blue-600 py-2 text-sm font-semibold text-white">
                {dict.nav.register}
              </Link>
            </div>
          )}
        </div>
      )}
    </header>
  );
}
