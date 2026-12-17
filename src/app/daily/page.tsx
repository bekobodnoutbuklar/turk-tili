"use client";

import { useProgress } from "@/components/progress-provider";
import { t, Language } from "@/lib/i18n";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Flame, Check, Zap, Book, Clock, Star } from "lucide-react";

const TASKS = [
  { id: "words", title: { uz: "5 ta yangi so'z o'rganing", tr: "5 yeni kelime öğren", en: "Learn 5 new words" }, xp: 10, icon: Book },
  { id: "grammar", title: { uz: "Bitta grammatika mashqini bajaring", tr: "Bir dil bilgisi alıştırması yap", en: "Complete one grammar exercise" }, xp: 15, icon: Zap },
  { id: "quiz", title: { uz: "Qisqa test yeching", tr: "Kısa bir test çöz", en: "Take a short quiz" }, xp: 20, icon: Check },
  { id: "review", title: { uz: "O'rgangan so'znikni takrorlang", tr: "Öğrenmiş kelimeleri tekrarlayın", en: "Review learned vocabulary" }, xp: 10, icon: Clock },
];

export default function DailyPage() {
  const { progress, settings, addXp, setDailyGoalProgress } = useProgress();
  const lang = progress.language as Language;
  const goalPercent = Math.min(100, Math.round((progress.dailyGoalProgressMinutes / (progress.dailyGoalMinutes * 60)) * 100));
  const completedTasks = 3; // mock

  return (
    <div className="px-4 py-6 md:px-8 lg:px-12">
      <div className="max-w-2xl mx-auto">
        <div className="mb-8">
          <h1 className="text-2xl font-bold text-navy">{t(lang, "daily.title")}</h1>
          <p className="text-slate">{t(lang, "daily.subtitle")}</p>
        </div>

        <Card className="mb-8 p-6">
          <CardHeader className="pb-4">
            <CardTitle className="text-lg">{t(lang, "daily.goal")}</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center justify-between mb-6">
              <div>
                <p className="text-sm text-slate">{t(lang, "daily.goalProgress")}</p>
                <Progress value={goalPercent} className="h-3 w-full mt-2" />
              </div>
              <div className="text-right">
                <p className="text-lg font-bold text-navy">{progress.dailyGoalMinutes} {t(lang, "common.minutes")}</p>
              </div>
            </div>
            <div className="flex gap-2">
              {[5, 10, 15, 30].map((m) => (
                <Button key={m} size="sm" variant={progress.dailyGoalMinutes === m ? "default" : "outline"} onClick={() => {}}>
                  {m} {t(lang, "common.minutes")}
                </Button>
              ))}
            </div>
          </CardContent>
        </Card>

        <div className="mb-8">
          <h3 className="font-semibold text-navy mb-4">{t(lang, "daily.tasks")}</h3>
          <div className="space-y-3">
            {TASKS.map((task) => {
              const Icon = task.icon;
              return (
                <Card key={task.id} className="p-4 flex items-center justify-between hover:shadow-sm transition-shadow cursor-pointer border border-border">
                  <div className="flex items-center gap-3">
                    <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-blue-50 text-blue-600">
                      <Icon className="h-4 w-4" />
                    </div>
                    <span className="text-sm font-medium text-navy">{task.title[lang]}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-xs text-slate">+{task.xp} XP</span>
                    <Button size="sm" variant="success" onClick={() => {
                      addXp(task.xp);
                      setDailyGoalProgress(5);
                    }}>{t(lang, "common.completed")}</Button>
                  </div>
                </Card>
              );
            }            )}
          </div>

          <div className="mt-6 flex items-center gap-3">
            <div className="flex h-8 w-8 items-center justify-center rounded-full bg-warning/20 text-warning font-bold">
              {progress.streak}
            </div>
            <div>
              <p className="text-sm font-medium text-navy">{t(lang, "common.streak")}</p>
              <p className="text-xs text-slate">{t(lang, "daily.xpEarned")}: +{completedTasks * 10} XP</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
