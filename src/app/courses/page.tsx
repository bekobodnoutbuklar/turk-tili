"use client";

import { useProgress } from "@/components/progress-provider";
import { t, Language, LEVELS } from "@/lib/i18n";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { BookOpen, Star, Zap, ShieldCheck, GraduationCap } from "lucide-react";
import { cn } from "@/lib/utils";

const LEVEL_INFO: Record<string, { icon: any; color: string }> = {
  A1: { icon: Star, color: "bg-turk-red/10 text-turk-red border-turk-red" },
  A2: { icon: Zap, color: "bg-orange-500/10 text-orange-500 border-orange-500" },
  B1: { icon: BookOpen, color: "bg-blue-500/10 text-blue-500 border-blue-500" },
  B2: { icon: ShieldCheck, color: "bg-indigo-500/10 text-indigo-500 border-indigo-500" },
  C1: { icon: GraduationCap, color: "bg-purple-500/10 text-purple-500 border-purple-500" },
};

export default function CoursesPage() {
  const { progress } = useProgress();
  const lang = progress.language as Language;

  return (
    <div className="px-4 py-6 md:px-8 lg:px-12">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-3xl font-bold text-navy mb-8">{t(lang, "levels.title")}</h1>
        <p className="text-slate mb-8">{t(lang, "levels.subtitle")}</p>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {LEVELS.map((level) => {
            const info = LEVEL_INFO[level];
            const Icon = info.icon;
            const completed = Object.values(progress.completedLessons).filter(Boolean).length;
            const levelProgress = Math.min(100, Math.round((completed / 50) * 100));
            const isUnlocked = progress.level === level || LEVELS.indexOf(progress.level) < LEVELS.indexOf(level);
            return (
              <Card key={level} className={cn("group cursor-pointer hover:shadow-md transition-shadow border-t-2 border-transparent", isUnlocked ? "border-t-turk-red" : "border-slate-light")} onClick={() => {}}>
                <CardHeader className="p-5">
                  <div className="flex items-center justify-between mb-3">
                    <div className={`flex h-10 w-10 items-center justify-center rounded-lg ${info.color}`}>
                      <Icon className="h-5 w-5" />
                    </div>
                    <Badge variant={isUnlocked ? "success" : "default"} className="text-xs">{isUnlocked ? t(lang, "common.unlocked") : t(lang, "common.locked")}</Badge>
                  </div>
                  <CardTitle className="text-xl">{level}</CardTitle>
                  <CardDescription className="mt-2">{t(lang, `levels.${level.toLowerCase()}.title`, {})}</CardDescription>
                </CardHeader>
                <CardContent className="p-5">
                  <ul className="space-y-2 mb-6 text-sm text-slate">
                    {t(lang, `levels.${level.toLowerCase()}.objectives`, {}).split(",").map((o, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <Star className="h-3 w-3 text-turk-red mt-1 shrink-0" />
                        {o.trim()}
                      </li>
                    ))}
                  </ul>
                  <div className="flex items-center gap-2">
                    <Progress value={levelProgress} className="h-2 flex-1" />
                    <span className="text-xs font-medium text-navy">{levelProgress}%</span>
                  </div>
                  <div className="mt-4">
                    <Button asChild className="w-full">
                      <Link href={`/courses/${level}`}>{t(lang, "common.start")}</Link>
                    </Button>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </div>
  );
}
