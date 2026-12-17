"use client";

import { useProgress } from "@/components/progress-provider";
import { t, Language } from "@/lib/i18n";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { LESSONS_BY_LEVEL } from "@/content/lessons";
import { BookOpen, Play, Clock, Star } from "lucide-react";
import { cn } from "@/lib/utils";

const MODULES = [
  { id: "alphabet", title: { uz: "Turk Alifbosi", tr: "Türk Alfabesi", en: "Turkish Alphabet" }, icon: BookOpen },
  { id: "numbers", title: { uz: "Raqamlar", tr: "Sayılar", en: "Numbers" }, icon: Star },
  { id: "greetings", title: { uz: "Salomlashish", tr: "Selamlaşma", en: "Greetings" }, icon: Play },
  { id: "pronouns", title: { uz: "Shaxslik zamonlari", tr: "Kişisel Zamirler", en: "Personal Pronouns" }, icon: Star },
  { id: "vocabulary", title: { uz: "Asosiy lug'at", tr: "Temel Kelimeler", en: "Basic Vocabulary" }, icon: BookOpen },
  { id: "grammar", title: { uz: "Asosiy grammatika", tr: "Temel Dil Bilgisi", en: "Basic Grammar" }, icon: Play },
];

export default function LearnPage() {
  const { progress } = useProgress();
  const lang = progress.language as Language;

  return (
    <div className="px-4 py-6 md:px-8 lg:px-12">
      <div className="max-w-7xl mx-auto">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-2xl font-bold text-navy">{t(lang, "common.learn")}</h1>
            <p className="text-slate">{'A0/A1'} boshlang'ich yo'li - alifobodan boshlab.</p>
          </div>
          <Button asChild>
            <Link href="/courses/A1">{t(lang, "common.start")}</Link>
          </Button>
        </div>

        <div className="mb-8">
          <div className="flex items-center gap-2 mb-3">
            <Star className="h-4 w-4 text-turk-red" />
            <span className="text-sm font-medium text-navy">{'A0 / A1'}</span>
          </div>
          <h2 className="text-3xl font-bold text-navy mb-2">Turk Alifbosi va Raqamlar</h2>
          <p className="text-slate">Turk tilini nolidan o'rganing. Avval alifbo, keyin raqamlar va ifodalar.</p>
          <div className="mt-4">
            <Progress value={30} className="h-3" />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {MODULES.map((m) => {
            const Icon = m.icon;
            return (
              <Card key={m.id} className="group cursor-pointer hover:shadow-md transition-shadow border-t-2 border-t-transparent group-hover:border-turk-red" onClick={() => {}}>
                <CardHeader className="p-5">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-turk-red/10 text-turk-red mb-4">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="font-bold text-navy">{t(lang, m.title as any)}</h3>
                </CardHeader>
                <CardContent className="p-5">
                  <Button size="sm" asChild variant="outline" className="w-full">
                    <Link href={`/learn/${m.id}`}>{t(lang, "common.start")}</Link>
                  </Button>
                </CardContent>
              </Card>
            );
          })}
        </div>

        <div className="mt-12 p-8 rounded-xl border border-border bg-slate-light text-center">
          <h3 className="font-bold text-navy text-lg mb-2">Yo'nalish</h3>
          <p className="text-slate text-sm mb-4">{'Alifbo → Raqamlar → Salomlashish → Zamonlar → Lug‘at → Grammatika'}</p>
          <Button asChild>
            <Link href="/learn/alphabet">{t(lang, "common.start")}</Link>
          </Button>
        </div>
      </div>
    </div>
  );
}
