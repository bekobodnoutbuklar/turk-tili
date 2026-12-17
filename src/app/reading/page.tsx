"use client";

import { useProgress } from "@/components/progress-provider";
import { t, Language, LEVELS } from "@/lib/i18n";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { FileText, Clock } from "lucide-react";

const TEXTS = [
  { level: "A1", title: { uz: "Mening oila", tr: "Ailem", en: "My Family" }, words: 5 },
  { level: "A2", title: { uz: "Mening kunim", tr: "Günüm", en: "My Day" }, words: 12 },
  { level: "B1", title: { uz: "Shahar sarg'rashi", tr: "Şehrimde gezinti", en: "City Tour" }, words: 20 },
  { level: "B2", title: { uz: "Ish joyida", tr: "İş yerinde", en: "At Work" }, words: 35 },
  { level: "C1", title: { uz: "Akademik maqola", tr: "Akademik makale", en: "Academic Article" }, words: 60 },
];

export default function ReadingPage() {
  const { progress } = useProgress();
  const lang = progress.language as Language;

  return (
    <div className="px-4 py-6 md:px-8 lg:px-12">
      <div className="max-w-3xl mx-auto">
        <div className="mb-10">
          <h1 className="text-2xl font-bold text-navy">{t(lang, "common.reading")}</h1>
          <p className="text-slate">Turk tilidagi matnlarni o'qing va tushunishingizni tekshiring.</p>
        </div>
        <div className="space-y-4">
          {TEXTS.map((item) => (
            <Card key={item.level} className="p-6 hover:shadow-md transition-shadow group">
              <div className="flex items-center justify-between">
                <div>
                  <div className="flex items-center gap-2 mb-2">
                    <Badge variant="outline" className="text-xs">{item.level}</Badge>
                    <span className="text-xs text-slate uppercase tracking-wider">{item.words} {t(lang, "common.word")}</span>
                  </div>
                  <h3 className="text-lg font-bold text-navy">{t(lang, item.title as any)}</h3>
                  <p className="text-slate text-sm mt-1">Matn o'qing va tarjimani ko'ring.</p>
                </div>
                <Button size="sm" asChild>
                  <button className="text-turk-red">{t(lang, "common.start")}</button>
                </Button>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}
