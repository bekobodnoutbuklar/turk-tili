"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Menu, X, Sun, Moon, Globe, User, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useProgress } from "@/components/progress-provider";
import { t, LANGUAGES, Language } from "@/lib/i18n";
import { cn } from "@/lib/utils";

export function Header() {
  const pathname = usePathname();
  const { progress, setLanguage } = useProgress();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [theme, setTheme] = useState<"light" | "dark">("light");

  useEffect(() => {
    const stored = localStorage.getItem("turkcha:theme");
    setTheme((stored as "light" | "dark") || "light");
  }, []);

  const lang = LANGUAGES[progress.language as Language];

  const navItems = [
    { href: "/", label: "home", exact: true },
    { href: "/dashboard", label: "dashboard" },
    { href: "/learn", label: "learn" },
    { href: "/courses", label: "courses" },
    { href: "/grammar", label: "grammar" },
    { href: "/vocabulary", label: "vocabulary" },
    { href: "/listening", label: "listening" },
    { href: "/reading", label: "reading" },
    { href: "/tests", label: "tests" },
    { href: "/daily", label: "daily" },
    { href: "/statistics", label: "statistics" },
    { href: "/settings", label: "settings" },
  ];

  const activeItem = navItems.find((i) => (i.exact ? pathname === i.href : pathname.startsWith(i.href)));

  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/80">
      <div className="flex h-16 items-center justify-between gap-4 px-4">
        <div className="flex items-center gap-3">
          <button
            className="md:hidden p-2 text-navy hover:bg-slate-light rounded-md"
            onClick={() => setMobileOpen(true)}
            aria-label="Open menu"
          >
            <Menu className="h-5 w-5" />
          </button>
          <Link href="/" className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-turk-red text-white font-bold shadow-sm">
              T
            </div>
            <span className="text-xl font-bold tracking-tight">Turkcha<span className="text-turk-red">Academy</span></span>
          </Link>
        </div>

        <div className="hidden md:flex items-center gap-8">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "text-sm font-medium transition-colors",
                activeItem === item ? "text-turk-red" : "text-slate hover:text-navy",
              )}
            >
              {t(progress.language as Language, `nav.${item.label}`)}
            </Link>
          ))}
        </div>

        <div className="flex items-center gap-3">
          <div className="hidden sm:flex items-center gap-2">
            <span className="text-xs font-medium text-slate">{lang.label}</span>
            <button
              className="flex h-7 w-7 items-center justify-center rounded-full border border-input bg-background text-navy hover:bg-slate-light"
              onClick={() => setMobileOpen(true)}
              aria-label="Language selector"
            >
              <Globe className="h-4 w-4" />
            </button>
          </div>
          <button
            className="hidden md:flex h-8 items-center gap-2 rounded-lg border border-input bg-background px-3 py-2 text-sm font-medium transition-colors hover:bg-slate-light"
            onClick={() => setMobileOpen(true)}
          >
            <User className="h-4 w-4" />
            {t(progress.language as Language, "common.login")}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="fixed inset-0 z-50 flex flex-col bg-navy/95 backdrop-blur-md" onClick={() => setMobileOpen(false)}>
          <div className="flex items-center justify-between px-4 py-4 border-b border-white/10">
            <Link href="/" className="flex items-center gap-2">
              <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-turk-red text-white font-bold">
                T
              </div>
              <span className="text-lg font-bold tracking-tight">Turkcha<span className="text-turk-red">Academy</span></span>
            </Link>
            <button onClick={() => setMobileOpen(false)} className="p-2 text-white/80 hover:text-white">
              <X className="h-5 w-5" />
            </button>
          </div>
          <div className="flex-1 overflow-y-auto px-4 py-6 space-y-2">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className={cn(
                  "block px-4 py-3 rounded-lg text-sm font-medium transition-colors",
                  activeItem === item ? "bg-turk-red/20 text-turk-red" : "text-white/80 hover:text-white hover:bg-white/10",
                )}
              >
                {t(progress.language as Language, `nav.${item.label}`)}
              </Link>
            ))}
            <div className="border-t border-white/10 pt-4 mt-4 space-y-3">
              <label className="text-xs font-medium text-white/60 uppercase tracking-wider">{t(progress.language as Language, "common.language")}</label>
              <div className="flex gap-2">
                {Object.entries(LANGUAGES).map(([key, info]) => (
                  <button
                    key={key}
                    onClick={(e) => {
                      e.stopPropagation();
                      setLanguage(key as Language);
                    }}
                    className={cn(
                      "px-3 py-2 rounded-md text-sm font-medium transition-colors",
                      progress.language === key ? "bg-turk-red text-white" : "bg-white/10 text-white/80 hover:text-white",
                    )}
                  >
                    {info.label}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
