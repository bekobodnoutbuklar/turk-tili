"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useProgress } from "@/components/progress-provider";
import { t, Language } from "@/lib/i18n";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Play, BookOpen, Flame, Zap, Users, Globe, Star, BarChart3,
} from "lucide-react";
import { cn } from "@/lib/utils";

const LEVEL_CARDS = [
  { level: "A1", title: { uz: "Boshlang'ich", tr: "Başlangıç", en: "Beginner" }, desc: { uz: "Asosiy so'zlar", tr: "Temel kelimeler", en: "Basic words" } },
  { level: "A2", title: { uz: "Boshta", tr: "İlk Seviye", en: "Elementary" }, desc: { uz: "Oddiy gaplashish", tr: "Basit iletişim", en: "Simple communication" } },
  { level: "B1", title: { uz: "O'rta", tr: "Orta", en: "Intermediate" }, desc: { uz: "Murakkab gaplar", tr: "Karmaşık cümleler", en: "Complex sentences" } },
  { level: "B2", title: { uz: "O'rta-yuqori", tr: "Orta-Üstü", en: "Upper-Intermediate" }, desc: { uz: "Keng so'z boylik", tr: "Geniş kelime dağarcığı", en: "Extended vocabulary" } },
  { level: "C1", title: { uz: "Ilg'or", tr: "İleri", en: "Advanced" }, desc: { uz: "Rasmiy til", tr: "Rasmi Türkçe", en: "Formal Turkish" } },
];

const BENEFITS = [
  { icon: Play, title: { uz: "Amaliy darslar", tr: "Pratik dersler", en: "Practical lessons" }, desc: { uz: "Har bir darsda mashqlar bor.", tr: "Her derste alıştırmalar var.", en: "Exercises in every lesson." } },
  { icon: Flame, title: { uz: "Kecha qo'lda", tr: "Günlük serüven", en: "Daily streak" }, desc: { uz: "Har kuni o'rganishni davom ettiring.", tr: "Günlük öğrenmeye devam edin.", en: "Keep learning every day." } },
  { icon: Zap, title: { uz: "XP va yutuqlar", tr: "XP ve rozetler", en: "XP and badges" }, desc: { uz: "Darslarni bajaring va yutuq oling.", tr: "Dersleri tamamlayarak rozet kazanın.", en: "Complete lessons and earn badges." } },
  { icon: Users, title: { uz: "Uzbek nutq qiluvchilarga", tr: "Özbekçe konuşanlar için", en: "For Uzbek speakers" }, desc: { uz: "Izohlar o'zbek tilida beriladi.", tr: "Açıklamalar Özbekçe'de verilir.", en: "Explanations in Uzbek." } },
];

export default function HomePage() {
  const { progress } = useProgress();
  const lang = progress.language as Language;
  const [levelProgress, setLevelProgress] = useState(0);

  useEffect(() => {
    const completed = Object.values(progress.completedLessons).filter(Boolean).length;
    setLevelProgress(Math.min(100, Math.round((completed / 50) * 100)));
  }, [progress.completedLessons]);

  return (
    <div className="min-h-screen bg-offwhite">
      <section className="px-4 py-12 md:px-8 lg:px-12">
        <div className="max-w-7xl mx-auto">
          {/* Hero */}
          <div className="text-center md:text-left max-w-4xl mx-auto md:mx-0 mb-16 relative overflow-hidden rounded-2xl border border-border bg-white p-8 md:p-16 shadow-sm">
            <div className="absolute -right-6 -top-6 w-32 h-32 bg-turk-red/10 rounded-full blur-3xl" />
            <div className="relative z-10">
              <div className="inline-flex items-center gap-2 rounded-full border border-border bg-turk-red/10 px-3 py-1 text-turk-red text-xs font-medium mb-6">
                <span className="relative flex h-2 w-2"><span className="animate-pulse absolute inline-flex h-full w-full rounded-full bg-turk-red opacity-75"></span><span className="relative inline-flex rounded-full h-2 w-2 bg-turk-red"></span></span>
                {t(lang, "common.beginner")}
              </div>
              <h1 className="text-4xl md:text-6xl font-bold tracking-tight text-navy mb-6 leading-tight">
                {t(lang, "home.heroTitle")}
              </h1>
              <p className="text-lg md:text-xl text-slate mb-8 max-w-xl leading-relaxed">
                {t(lang, "home.heroSubtitle")}
              </p>
              <div className="flex flex-col sm:flex-row gap-3 justify-center md:justify-start items-center md:items-start">
                <Link href="/learn">
                  <Button size="lg" className="w-full sm:w-auto bg-turk-red text-white shadow-lg hover:bg-red-700">
                    {t(lang, "home.primaryCta")}
                  </Button>
                </Link>
                <Link href="/tests">
                  <Button size="lg" variant="outline" className="w-full sm:w-auto">
                    {t(lang, "home.secondaryCta")}
                  </Button>
                </Link>
              </div>
            </div>
          </div>

          {/* Stats bar */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12">
            {[100, 50, 0, 5].map((stat, i) => (
              <div key={i} className="rounded-xl border border-border bg-white p-6 shadow-sm">
                <div className="text-2xl font-bold text-navy">{stat}</div>
                <div className="text-xs text-slate uppercase tracking-wider mt-1">{i === 0 ? t(lang, "home.lessons") : i === 1 ? t(lang, "home.levels") : i === 2 ? t(lang, "common.xp") : t(lang, "common.minutes")}</div>
              </div>
            ))}
          </div>

          {/* Level cards */}
          <div className="mb-12">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-bold text-navy">{t(lang, "home.levels")}</h2>
              <Link href="/courses" className="text-sm font-medium text-turk-red hover:underline">
                {t(lang, "common.continueLearning")} →
              </Link>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
              {LEVEL_CARDS.map((card) => (
                <Card key={card.level} className="group cursor-pointer hover:shadow-md transition-shadow border-t-2 border-t-transparent group-hover:border-turk-red">
                  <CardHeader className="p-4">
                    <CardTitle className="text-lg">{card.level}</CardTitle>
                    <CardDescription className="text-turk-red font-medium">{card.title[lang]}</CardDescription>
                  </CardHeader>
                  <CardContent className="p-4">
                    <p className="text-sm text-slate">{card.desc[lang]}</p>
                    <div className="mt-4 h-1.5 bg-slate-light rounded-full overflow-hidden">
                      <div className="h-full bg-turk-red" style={{ width: levelProgress }} />
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          {/* Benefits */}
          <div className="mb-12">
            <h2 className="text-xl font-bold text-navy mb-8">{t(lang, "home.benefits")}</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {BENEFITS.map((b) => (
                <Card key={b.icon.toString()} className="p-6 text-center hover:shadow-md transition-shadow">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-turk-red/10 text-turk-red mx-auto mb-4">
                    <b.icon className="h-5 w-5" />
                  </div>
                  <h3 className="font-semibold text-navy mb-2">{b.title[lang]}</h3>
                  <p className="text-sm text-slate leading-relaxed">{b.desc[lang]}</p>
                </Card>
              ))}
            </div>
          </div>

          {/* Features */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <Card className="p-8 text-center border-l-4 border-l-turk-red">
              <div className="flex items-center justify-center gap-2 text-3xl text-turk-red mb-4"><Star className="h-6 w-6" /></div>
              <h3 className="font-bold text-navy text-lg mb-2">{t(lang, "home.features")}</h3>
              <p className="text-sm text-slate">{t(lang, "home.footer.description")}</p>
            </Card>
            <Card className="p-8 text-center border-l-4 border-l-navy">
              <div className="flex items-center justify-center gap-2 text-3xl text-navy mb-4"><BarChart3 className="h-6 w-6" /></div>
              <h3 className="font-bold text-navy text-lg mb-2">{t(lang, "home.stats")}</h3>
              <p className="text-sm text-slate">Har bir darajangizning tajribasini kuzatib boring.</p>
            </Card>
            <Card className="p-8 text-center border-l-4 border-l-success">
              <div className="flex items-center justify-center gap-2 text-3xl text-success mb-4"><Globe className="h-6 w-6" /></div>
              <h3 className="font-bold text-navy text-lg mb-2">{t(lang, "common.language")}</h3>
              <p className="text-sm text-slate">Uzbek, Turk va Ingliz tillari bilan.</p>
            </Card>
          </div>
        </div>
      </section>
      <footer className="border-t border-border bg-white px-4 py-8 md:px-12">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="flex items-center gap-2">
            <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-turk-red text-white font-bold">T</div>
            <span className="text-lg font-bold tracking-tight">Turkcha<span className="text-turk-red">Academy</span></span>
          </div>
          <p className="text-sm text-slate">{t(lang, "home.footer.description")}</p>
          <div className="flex gap-4">
            {["🇺🇿", "🇹🇷", "🇺🇸"].map((f) => (
              <span key={f} className="text-lg">{f}</span>
            ))}
          </div>
        </div>
        <p className="text-xs text-slate text-center mt-6">{t(lang, "home.footer.rights")}</p>
      </footer>
    </div>
  );
}
