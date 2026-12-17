"use client";

import { useProgress } from "@/components/progress-provider";
import { t, Language } from "@/lib/i18n";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Separator } from "@/components/ui/separator";
import {
  Flame, Zap, BookOpen, Star, ArrowRight, TrendingUp, Clock, Users,
} from "lucide-react";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar } from "recharts";
import Link from "next/link";

const WEEK_DAYS = ["D", "S", "S", "C", "P", "J", "S"];

export default function DashboardPage() {
  const { progress, addXp, markLessonComplete, setDailyGoalProgress, settings } = useProgress();
  const lang = progress.language as Language;

  const completedCount = Object.values(progress.completedLessons).filter(Boolean).length;
  const levelProgress = Math.min(100, Math.round((completedCount / 50) * 100));
  const goalPercent = Math.min(100, Math.round((progress.dailyGoalProgressMinutes / (progress.dailyGoalMinutes * 60)) * 100));

  const weeklyData = [
    { name: "Du", minutes: 12, xp: 120 },
    { name: "Se", minutes: 8, xp: 80 },
    { name: "Ch", minutes: 15, xp: 150 },
    { name: "Pa", minutes: 10, xp: 100 },
    { name: "Ju", minutes: 18, xp: 180 },
    { name: "Sh", minutes: 5, xp: 50 },
    { name: "Ya", minutes: 20, xp: 200 },
  ];

  const recentTests = progress.testHistory.slice(0, 5);

  return (
    <div className="px-4 py-6 md:px-8 lg:px-12">
      <div className="max-w-7xl mx-auto">
        {/* Welcome */}
        <div className="flex items-start justify-between mb-8">
          <div>
            <h1 className="text-2xl font-bold text-navy">{t(lang, "dashboard.welcome", { name: progress.userId || t(lang, "common.welcomeGuest") })}</h1>
            <p className="text-slate">{t(lang, "dashboard.currentLevel")}: <span className="font-semibold text-turk-red">{progress.level}</span></p>
          </div>
          <div className="flex h-12 w-12 items-center justify-center rounded-full bg-turk-red/10 text-turk-red font-bold">
            {progress.userId?.charAt(0)?.toUpperCase() || "G"}
          </div>
        </div>

        {/* Stats cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <Card className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs text-slate uppercase tracking-wider">{t(lang, "dashboard.totalXp")}</p>
                <p className="text-3xl font-bold text-navy">{progress.xp}</p>
              </div>
              <Zap className="text-turk-red" />
            </div>
          </Card>
          <Card className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs text-slate uppercase tracking-wider">{t(lang, "dashboard.completedLessons")}</p>
                <p className="text-3xl font-bold text-navy">{completedCount}</p>
              </div>
              <BookOpen className="text-turk-red" />
            </div>
          </Card>
          <Card className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs text-slate uppercase tracking-wider">{t(lang, "dashboard.currentStreak")}</p>
                <p className="text-3xl font-bold text-navy">{progress.streak}</p>
                <span className="text-xs font-medium text-success">{t(lang, "common.days")}</span>
              </div>
              <Flame className="text-warning" />
            </div>
          </Card>
        </div>

        {/* Daily goal */}
        <Card className="mb-8">
          <CardHeader className="p-5">
            <CardTitle className="text-lg">{t(lang, "dashboard.dailyGoal")}</CardTitle>
          </CardHeader>
          <CardContent className="p-5">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-slate text-sm">{t(lang, "dashboard.goalProgress")}</p>
                <div className="flex items-center gap-2 mt-2">
                  <Progress value={goalPercent} className="h-3 w-3/4" />
                  <span className="text-sm font-medium text-navy">{goalPercent}%</span>
                </div>
              </div>
              <div className="text-right">
                <p className="text-xs text-slate">{t(lang, "common.dailyGoal")}</p>
                <p className="text-lg font-bold text-navy">{progress.dailyGoalMinutes} {t(lang, "common.minutes")}</p>
              </div>
            </div>
            <div className="mt-4 flex gap-3">
              {[5, 10, 15, 30].map((m) => (
                <Button
                  key={m}
                  size="sm"
                  variant={progress.dailyGoalMinutes === m ? "default" : "outline"}
                  onClick={() => {
                    setDailyGoalProgress(0);
                    // set goal - simplified
                  }}
                >
                  {m} {t(lang, "common.minutes")}
                </Button>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Weekly chart + recent tests */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-8">
          <Card className="lg:col-span-2 p-6">
            <CardHeader className="pb-4">
              <CardTitle className="text-lg">{t(lang, "dashboard.weeklyActivity")}</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={weeklyData}>
                    <CartesianGrid strokeDasharray="3 3" className="text-border" />
                    <XAxis dataKey="name" className="text-slate" />
                    <YAxis className="text-slate" />
                    <Tooltip />
                    <Line type="monotone" dataKey="minutes" stroke="#e63946" strokeWidth={3} dot />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>
          <Card className="p-6">
            <CardHeader className="pb-4">
              <CardTitle className="text-lg">{t(lang, "dashboard.recentTests")}</CardTitle>
            </CardHeader>
            <CardContent className="p-0">
              {recentTests.length === 0 ? (
                <div className="p-6 text-center text-slate">{t(lang, "dashboard.noTests")}</div>
              ) : (
                <div className="divide-y divide-border">
                  {recentTests.map((test) => (
                    <div key={test.id} className="p-4 flex items-center justify-between">
                      <div>
                        <p className="text-sm font-medium text-navy">{test.topic}</p>
                        <p className="text-xs text-slate">{test.level}</p>
                      </div>
                      <div className="text-right">
                        <p className="text-sm font-bold text-navy">{test.percentage}%</p>
                        <Badge variant={test.percentage >= 70 ? "success" : "warning"} className="text-xs">
                          {test.correct}/{test.questionCount}
                        </Badge>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>
        </div>

        {/* Recommended lesson + daily challenge */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <Card className="p-6">
            <CardHeader className="pb-4">
              <div className="flex items-center gap-2">
                <Star className="text-turk-red" />
                <CardTitle className="text-lg">{t(lang, "dashboard.recommendedLesson")}</CardTitle>
              </div>
            </CardHeader>
            <CardContent className="p-0">
              <div className="p-6 flex items-center justify-between border-b border-border pb-4">
                <div>
                  <p className="text-sm font-medium text-navy">{t(lang, "levels.a1.title")}</p>
                  <p className="text-xs text-slate">{t(lang, "levels.a1.description")}</p>
                </div>
                <Button size="sm" asChild>
                  <Link href="/courses/A1">{t(lang, "dashboard.startLesson")} <ArrowRight className="ml-2 h-4 w-4" /></Link>
                </Button>
              </div>
            </CardContent>
          </Card>
          <Card className="p-6">
            <CardHeader className="pb-4">
              <div className="flex items-center gap-2">
                <Clock className="text-warning" />
                <CardTitle className="text-lg">{t(lang, "dashboard.dailyChallenge")}</CardTitle>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                <div className="flex items-start gap-3">
                  <div className="flex h-8 w-8 items-center justify-center rounded-full bg-blue-50 text-blue-600">1</div>
                  <div>
                    <p className="text-sm font-medium text-navy">{t(lang, "daily.learnWords")}</p>
                    <p className="text-xs text-slate">+10 XP</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="flex h-8 w-8 items-center justify-center rounded-full bg-blue-50 text-blue-600">2</div>
                  <div>
                    <p className="text-sm font-medium text-navy">{t(lang, "daily.completeGrammar")}</p>
                    <p className="text-xs text-slate">+15 XP</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="flex h-8 w-8 items-center justify-center rounded-full bg-blue-50 text-blue-600">3</div>
                  <div>
                    <p className="text-sm font-medium text-navy">{t(lang, "daily.takeQuiz")}</p>
                    <p className="text-xs text-slate">+20 XP</p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
