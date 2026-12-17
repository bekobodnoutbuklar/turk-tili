"use client";

import { useProgress } from "@/components/progress-provider";
import { t, Language, LEVELS } from "@/lib/i18n";
import { useParams } from "next/navigation";
import { useEffect, useState } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { cn } from "@/lib/utils";
import { LESSONS_BY_LEVEL } from "@/content/lessons";
import { ArrowRight, Play, Lock, Clock } from "lucide-react";

export default function LevelPage() {
  const { progress, markLessonComplete } = useProgress();
  const lang = progress.language as Language;
  const params = useParams();
  const level = (params.level as string) || "A1";
  const lessons = LESSONS_BY_LEVEL[level as keyof typeof LESSONS_BY_LEVEL] || [];
  const [activeTab, setActiveTab] = useState<"all" | "locked" | "unlocked">("all");

  useEffect(() => {
    if (!LEVELS.includes(level as any)) {
      // redirect to A1
    }
  }, [level]);

  const completedCount = Object.values(progress.completedLessons).filter(Boolean).length;
  const levelProgress = Math.min(100, Math.round((completedCount / 50) * 100));
  const filtered = activeTab === "all" ? lessons : lessons.filter((l) => {
    const isCompleted = !!progress.completedLessons[l.id];
    return activeTab === "unlocked" ? isCompleted || true : !isCompleted;
  });

  const isUnlocked = progress.level === level || LEVELS.indexOf(progress.level) < LEVELS.indexOf(level as any);

  return (
    <div className="px-4 py-6 md:px-8 lg:px-12">
      <div className="max-w-7xl mx-auto">
        <nav className="flex items-center gap-2 mb-6">
          <Button variant="ghost" size="sm" asChild>
            <Link href="/courses">{t(lang, "levels.title")}</Link>
          </Button>
          <div className="h-3 w-1 bg-border rounded-full" />
          <h1 className="text-xl font-bold text-navy">{level}</h1>
        </nav>
        <div className="mb-8">
          <h2 className="text-2xl font-bold text-navy mb-2">{t(lang, `levels.${level.toLowerCase()}.title`, {})}</h2>
          <p className="text-slate">{t(lang, `levels.${level.toLowerCase()}.description`, {})}</p>
          <div className="mt-4">
            <Progress value={levelProgress} className="h-3" />
            <div className="flex justify-between text-xs text-slate mt-1">
              <span>{completedCount} / 50 {t(lang, "common.lessons")}</span>
              <span>{levelProgress}%</span>
            </div>
          </div>
        </div>

        <div className="flex gap-2 mb-6">
          {["all", "unlocked", "locked"].map((tab) => (
            <Button key={tab} size="sm" variant={activeTab === tab ? "default" : "outline"} onClick={() => setActiveTab(tab as any)}>
              {tab === "all" ? t(lang, "common.all") : tab === "unlocked" ? t(lang, "common.unlocked") : t(lang, "common.locked")}
            </Button>
          ))}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((lesson) => {
            const isCompleted = !!progress.completedLessons[lesson.id];
            const lessonUnlocked = isUnlocked || isCompleted;
            return (
              <Card key={lesson.id} className={cn("group cursor-pointer hover:shadow-md transition-shadow", !lessonUnlocked ? "opacity-70 pointer-events-none" : "")} onClick={() => lessonUnlocked ? window.location.assign(`/learn/${lesson.id}`) : undefined}>
                <CardHeader className="p-4">
                  <div className="flex items-center justify-between mb-2">
                    <Badge variant={isCompleted ? "success" : "default"} className="text-xs">{isCompleted ? t(lang, "common.completed") : t(lang, "common.lesson")}</Badge>
                    {!lessonUnlocked && <Lock className="h-4 w-4 text-slate" />}
                  </div>
                  <CardTitle className="text-base">{t(lang, lesson.title as any)}</CardTitle>
                  <CardDescription className="mt-2">{t(lang, lesson.description as any)}</CardDescription>
                </CardHeader>
                <CardContent className="p-4">
                  <div className="flex items-center justify-between text-xs text-slate mb-3">
                    <span><Clock className="h-3 w-3 mr-1" /> {lesson.estimatedMinutes} {t(lang, "common.minutes")}</span>
                    <span>{t(lang, lesson.module || "general")}</span>
                  </div>
                  <div className="flex gap-2">
                    <Button size="sm" variant={isCompleted ? "outline" : "default"} disabled={!lessonUnlocked} asChild>
                      <Link href={`/learn/${lesson.id}`}>
                        {t(lang, "common.start")} <ArrowRight className="ml-1 h-3 w-3" />
                      </Link>
                    </Button>
                    {isCompleted && <Play className="h-4 w-4 text-success" />}
                  </div>
                </CardContent>
              </Card>
            );
          })}
          {filtered.length === 0 && (
            <div className="col-span-3 flex flex-col items-center justify-center py-16 text-center">
              <p className="text-slate">{t(lang, "common.noData")}</p>
            </div>
          )}
        </div>

        {!isUnlocked && level !== "A1" && (
          <div className="mt-8 p-6 rounded-xl border border-dashed border-border bg-slate-light text-center">
            <p className="text-slate">{t(lang, "common.beginner")} A1 {t(lang, "common.start")}.</p>
          </div>
        )}
      </div>
    </div>
  );
}
