"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useProgress } from "@/components/progress-provider";
import { t, Language } from "@/lib/i18n";
import { cn } from "@/lib/utils";
import {
  LayoutDashboard, BookOpen, FileText, Headphones, Book, BarChart3,
  Settings, LogOut, User, Rocket, Star, ShieldCheck, Flame,
} from "lucide-react";

const NAV_ITEMS = [
  { href: "/dashboard", icon: LayoutDashboard, label: "dashboard" },
  { href: "/learn", icon: Rocket, label: "learn" },
  { href: "/courses", icon: BookOpen, label: "courses" },
  { href: "/grammar", icon: FileText, label: "grammar" },
  { href: "/vocabulary", icon: Book, label: "vocabulary" },
  { href: "/listening", icon: Headphones, label: "listening" },
  { href: "/reading", icon: ShieldCheck, label: "reading" },
  { href: "/tests", icon: Star, label: "tests" },
  { href: "/daily", icon: Flame, label: "daily" },
  { href: "/statistics", icon: BarChart3, label: "statistics" },
  { href: "/settings", icon: Settings, label: "settings" },
];

export function Sidebar({ className }: { className?: string }) {
  const pathname = usePathname();
  const { progress } = useProgress();
  const lang = progress.language as Language;

  return (
    <aside className={cn("hidden md:flex w-64 flex-col border-r border-border bg-background", className)}>
      <div className="flex h-16 items-center justify-between px-6">
        <Link href="/" className="flex items-center gap-2">
          <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-turk-red text-white font-bold">
            T
          </div>
          <span className="text-lg font-bold tracking-tight">Turkcha<span className="text-turk-red">Academy</span></span>
        </Link>
        <div className="flex items-center gap-2">
          <span className="text-xs font-medium text-slate">{t(lang, "nav.settings")}</span>
          <User className="h-4 w-4 text-slate" />
        </div>
      </div>
      <nav className="flex-1 space-y-1 px-3 py-4">
        {NAV_ITEMS.map((item) => {
          const Icon = item.icon;
          const isActive = pathname === item.href || (item.href !== "/" && pathname.startsWith(item.href));
          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "flex items-center gap-3 rounded-lg px-3 py-3 text-sm font-medium transition-colors",
                isActive ? "bg-turk-red/10 text-turk-red" : "text-slate hover:bg-slate-light hover:text-navy",
              )}
            >
              <Icon className="h-5 w-5" />
              {t(lang, `nav.${item.label}`)}
            </Link>
          );
        })}
      </nav>
      <div className="border-t border-border p-4">
        <Link href="/settings" className="flex items-center gap-3 rounded-lg px-3 py-3 text-sm font-medium text-slate hover:bg-slate-light hover:text-navy">
          <LogOut className="h-5 w-5" />
          {t(lang, "nav.logout")}
        </Link>
      </div>
    </aside>
  );
}

export function BottomNav() {
  const pathname = usePathname();
  const { progress } = useProgress();
  const lang = progress.language as Language;

  const items = [
    { href: "/dashboard", icon: LayoutDashboard, label: "dashboard" },
    { href: "/learn", icon: Rocket, label: "learn" },
    { href: "/tests", icon: Star, label: "tests" },
    { href: "/daily", icon: Flame, label: "daily" },
    { href: "/settings", icon: Settings, label: "settings" },
  ];

  return (
    <nav className="md:hidden fixed bottom-0 left-0 right-0 z-40 border-t border-border bg-background/95 backdrop-blur-md">
      <div className="flex h-16 items-center justify-around border-t border-border bg-background px-2">
        {items.map((item) => {
          const Icon = item.icon;
          const isActive = pathname === item.href;
          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "flex flex-col items-center gap-1 px-3 py-2 text-xs transition-colors",
                isActive ? "text-turk-red" : "text-slate hover:text-navy",
              )}
            >
              <Icon className={cn("h-5 w-5", isActive ? "text-turk-red" : "text-slate")} />
              <span>{t(lang, `nav.${item.label}`)}</span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
