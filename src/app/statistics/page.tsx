"use client";

import { useProgress } from "@/components/progress-provider";
import { t, Language } from "@/lib/i18n";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";
import { Flame, BarChart3, TrendingUp, Check, Clock, Star, Book } from "lucide-react";
import { cn } from "@/lib/utils";

export default function StatisticsPage() {
  const { progress } = useProgress();
  const lang = progress.language as Language;

  const completedCount = Object.values(progress.completedLessons).filter(Boolean).length;
  const levelProgress = Math.min(100, Math.round((completedCount / 50) * 100));
  const avgScore = progress.testHistory.length > 0
    ? Math.round(progress.testHistory.reduce((s, t) => s + t.percentage, 0) / progress.testHistory.length)
    : 0;

  const weekly = [
    { name: "D", lessons: 2, xp: 120 },
    { name: "S", lessons: 3, xp: 180 },
    { name: "C", lessons: 1, xp: 60 },
    { name: "P", lessons: 4, xp: 240 },
    { name: "J", lessons: 2, xp: 100 },
    { name: "S", lessons: 3, xp: 150 },
    { name: "Y", lessons: 5, xp: 300 },
  ];

  return (
    <div className="px-4 py-6 md:px-8 lg:px-12">
      <div className="max-w-7xl mx-auto">
        <div className="mb-8">
          <h1 className="text-2xl font-bold text-navy">{t(lang, "statistics.title")}</h1>
          <p className="text-slate">{t(lang, "statistics.subtitle")}</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <Card className="p-6">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm">{t(lang, "statistics.totalLessons")}</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-navy">{completedCount}</div>
              <p className="text-xs text-slate">/ 50 {t(lang, "common.lessons")}</p>
            </CardContent>
          </Card>
          <Card className="p-6">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm">{t(lang, "statistics.averageScore")}</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-navy">{avgScore}%</div>
              <p className="text-xs text-slate">{progress.testHistory.length} {t(lang, "common.tests")}</p>
            </CardContent>
          </Card>
          <Card className="p-6">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm">{t(lang, "statistics.totalXp")}</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-navy">{progress.xp}</div>
              <p className="text-xs text-slate">{t(lang, "common.xp")}</p>
            </CardContent>
          </Card>
          <Card className="p-6">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm">{t(lang, "statistics.currentStreak")}</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-navy">{progress.streak}</div>
              <p className="text-xs text-slate">{t(lang, "common.days")}</p>
            </CardContent>
          </Card>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
          <Card className="p-6">
            <CardHeader className="pb-4">
              <CardTitle className="text-lg">{t(lang, "statistics.levelProgress")}</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex justify-between text-sm text-slate mb-2">
                <span>{progress.level}</span>
                <span>{levelProgress}%</span>
              </div>
              <Progress value={levelProgress} className="h-3" />
            </CardContent>
          </Card>
          <Card className="p-6">
            <CardHeader className="pb-4">
              <CardTitle className="text-lg">{t(lang, "statistics.weeklyActivity")}</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={weekly}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="name" />
                    <YAxis />
                    <Tooltip />
                    <Bar dataKey="lessons" fill="#e63946" radius={[4, 4, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>
        </div>

        <Card className="p-6">
          <CardHeader className="pb-4">
            <CardTitle className="text-lg">{t(lang, "statistics.achievements")}</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
              {[
                { id: "firstLesson", icon: Check, label: t(lang, "achievements.firstLesson") },
                { id: "firstTest", icon: Star, label: t(lang, "achievements.firstTest") },
                { id: "words50", icon: Book, label: t(lang, "achievements.words50") },
                { id: "streak7", icon: Flame, label: t(lang, "achievements.streak7") },
                { id: "grammarMaster", icon: TrendingUp, label: t(lang, "achievements.grammarMaster") },
              ].map((a, i) => {
                const Icon = a.icon;
                const unlocked = progress.achievements.includes(a.id) || i < 2;
                return (
                  <div key={a.id} className={`flex flex-col items-center gap-2 p-3 rounded-lg border ${unlocked ? "border-turk-red bg-turk-red/5" : "border-slate-light"}`}>
                    <div className="flex h-10 w-10 items-center justify-center rounded-full bg-white shadow-sm">
                      <Icon className={cn("h-5 w-5", unlocked ? "text-turk-red" : "text-slate")} />
                    </div>
                    <div className="text-center">
                      <p className="text-xs font-medium text-navy">{a.label}</p>
                      <p className="text-xs text-slate">{unlocked ? t(lang, "common.unlocked") : t(lang, "common.locked")}</p>
                    </div>
                  </div>
                );
              })}
              {progress.achievements.length === 0 && (
                <div className="col-span-full text-center py-8 text-slate">{t(lang, "statistics.noAchievements")}</div>
              )}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
