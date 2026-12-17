"use client";

import { useProgress } from "@/components/progress-provider";
import { t, Language } from "@/lib/i18n";
import { useParams } from "next/navigation";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { ALPHABET, NUMBERS_0_10, NUMBERS_11_20, GREETINGS, PRONOUNS } from "@/content/beginner";
import { ArrowRight, Play, Check, BookOpen } from "lucide-react";

const MODULE_CONTENT: Record<string, { title: Record<Language, string>; desc: Record<Language, string>; items: any[] }> = {
  alphabet: {
    title: { uz: "Turk Alifbosi", tr: "Türk Alfabesi", en: "Turkish Alphabet" },
    desc: { uz: "29 ta harfni o'rganing", tr: "29 harfi öğrenin", en: "Learn 29 letters" },
    items: ALPHABET,
  },
  numbers: {
    title: { uz: "Raqamlar", tr: "Sayılar", en: "Numbers" },
    desc: { uz: "0 dan 100 gacha", tr: "0'dan 100'e kadar", en: "0 to 100" },
    items: [...NUMBERS_0_10, ...NUMBERS_11_20],
  },
  greetings: {
    title: { uz: "Salomlashish", tr: "Selamlaşma", en: "Greetings" },
    desc: { uz: "Asosiy ifodalar", tr: "Temel ifadeler", en: "Basic expressions" },
    items: GREETINGS,
  },
  pronouns: {
    title: { uz: "Shaxslik zamonlari", tr: "Kişisel Zamirler", en: "Personal Pronouns" },
    desc: { uz: "Ben, Sen, O, Biz, Siz, Onlar", tr: "Ben, Sen, O, Biz, Siz, Onlar", en: "I, you, he/she, we, you, they" },
    items: PRONOUNS,
  },
};

export default function LessonModulePage() {
  const { progress, markLessonComplete } = useProgress();
  const lang = progress.language as Language;
  const params = useParams();
  const id = (params.id as string) || "alphabet";
  const content = MODULE_CONTENT[id];

  if (!content) {
    return <div className="px-4 py-10 text-center">{t(lang, "common.noData")}</div>;
  }

  return (
    <div className="px-4 py-6 md:px-8 lg:px-12">
      <div className="max-w-4xl mx-auto">
        <nav className="flex items-center gap-2 mb-6">
          <Button variant="ghost" size="sm" asChild>
            <Link href="/learn">{t(lang, "common.learn")}</Link>
          </Button>
          <div className="h-3 w-1 bg-border rounded-full" />
          <h1 className="text-xl font-bold text-navy">{t(lang, content.title as any)}</h1>
        </nav>
        <Card className="mb-8 p-6">
          <CardHeader>
            <CardTitle className="text-2xl">{t(lang, content.title as any)}</CardTitle>
            <CardDescription className="mt-2 text-slate">{t(lang, content.desc as any)}</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
              {content.items.map((item, i) => {
                const turkish = item.turkish || item.letter || "";
                const uzbek = item.uzbek || item.uz || item.exampleUz || "";
                const english = item.english || item.exampleEn || "";
                return (
                  <Card key={i} className="p-4 text-center hover:shadow-sm transition-shadow border-t-2 border-t-transparent group-hover:border-turk-red">
                    <div className="text-3xl font-bold text-navy mb-2">{item.letter || item.turkish}</div>
                    <div className="text-sm font-medium text-turk-red mb-1">{item.lower || ""}</div>
                    <p className="text-xs text-slate mb-3">{uzbek}</p>
                    <div className="flex items-center justify-center gap-2">
                      <Badge variant="outline" className="text-xs">{english}</Badge>
                      <Button size="sm" variant="outline" className="h-8 w-8 p-0">
                        <Play className="h-4 w-4" />
                      </Button>
                    </div>
                  </Card>
                );
              })}
            </div>
          </CardContent>
        </Card>

        <div className="flex gap-3">
          <Button variant="outline" asChild>
            <Link href="/learn">{t(lang, "common.back")}</Link>
          </Button>
          <Button onClick={() => {}}>{t(lang, "common.complete") || t(lang, "common.start")}</Button>
        </div>
      </div>
    </div>
  );
}
