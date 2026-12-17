"use client";

import { useProgress } from "@/components/progress-provider";
import { t, Language } from "@/lib/i18n";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Headphones, Play, Volume2, Clock, MessageCircle } from "lucide-react";

const EXERCISES = [
  { level: "A1", title: { uz: "Boshlang'ich suhbatlar", tr: "Başlangıç diyalogları", en: "Beginner dialogues" }, audio: false },
  { level: "A2", title: { uz: "Kundalik suhbatlar", tr: "Günlük konuşmalar", en: "Everyday conversations" }, audio: false },
  { level: "B1", title: { uz: "O'rta darajadagi tinglash", tr: "Orta seviye dinleme", en: "Intermediate listening" }, audio: false },
  { level: "B2", title: { uz: "Yuqori darajadagi tinglash", tr: "İleri seviye dinleme", en: "Advanced listening" }, audio: false },
];

export default function ListeningPage() {
  const { progress } = useProgress();
  const lang = progress.language as Language;

  return (
    <div className="px-4 py-6 md:px-8 lg:px-12">
      <div className="max-w-3xl mx-auto">
        <div className="mb-10">
          <h1 className="text-2xl font-bold text-navy">{t(lang, "common.listening")}</h1>
          <p className="text-slate">Audio bilan tinglash ishlarini bajaring.</p>
        </div>
        <div className="space-y-4">
          {EXERCISES.map((ex) => (
            <Card key={ex.level} className="p-6 hover:shadow-md transition-shadow group">
              <div className="flex items-center justify-between">
                <div>
                  <div className="flex items-center gap-2 mb-2">
                    <Badge variant="outline" className="text-xs">{ex.level}</Badge>
                    <span className="text-xs text-slate uppercase tracking-wider">{t(lang, "common.daily")}</span>
                  </div>
                  <h3 className="text-lg font-bold text-navy">{t(lang, ex.title as any)}</h3>
                  <p className="text-slate text-sm mt-1">Audio tinglang va savollarga javob bering.</p>
                </div>
                <div className="flex items-center gap-3">
                  <Button size="sm" variant="outline" disabled className="flex-1">
                    <Volume2 className="h-4 w-4 mr-2" /> Audio
                  </Button>
                  <Button size="sm" asChild>
                    <button className="text-turk-red">{t(lang, "common.start")}</button>
                  </Button>
                </div>
              </div>
            </Card>
          ))}
        </div>
        <div className="mt-10 p-6 rounded-xl border border-dashed border-border bg-slate-light text-center">
          <div className="flex h-12 w-12 items-center justify-center rounded-full bg-turk-red/20 text-turk-red mx-auto mb-3">
            <Headphones className="h-6 w-6" />
          </div>
          <h3 className="font-bold text-navy mb-2">TTS tayyorlanmoqda</h3>
          <p className="text-slate text-sm">Matndan-govorga (TTS) integratsiyasi keyingi yangilanishda qo'shiladi.</p>
        </div>
      </div>
    </div>
  );
}
