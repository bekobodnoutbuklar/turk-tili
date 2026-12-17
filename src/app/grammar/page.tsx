"use client";

import { useProgress } from "@/components/progress-provider";
import { t, Language, LEVELS } from "@/lib/i18n";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { GRAMMAR_TOPICS } from "@/content/grammar";
import { BookOpen, FileText, Star, Clock, Zap } from "lucide-react";
import { cn } from "@/lib/utils";

const LEVEL_ICON: Record<string, any> = {
  A1: Star, A2: Zap, B1: FileText, B2: Clock, C1: BookOpen,
};
const LEVEL_COLOR: Record<string, string> = {
  A1: "bg-turk-red/10 text-turk-red", A2: "bg-orange-500/10 text-orange-500",
  B1: "bg-blue-500/10 text-blue-500", B2: "bg-indigo-500/10 text-indigo-500",
  C1: "bg-purple-500/10 text-purple-500",
};

export default function GrammarPage() {
  const { progress } = useProgress();
  const lang = progress.language as Language;

  return (
    <div className="px-4 py-6 md:px-8 lg:px-12">
      <div className="max-w-4xl mx-auto">
        <div className="mb-10">
          <h1 className="text-2xl font-bold text-navy">{t(lang, "grammar.title")}</h1>
          <p className="text-slate">{t(lang, "grammar.subtitle")}</p>
        </div>
        {LEVELS.map((level) => {
          const levelTopics = (GRAMMAR_TOPICS[level as keyof typeof GRAMMAR_TOPICS] as any)?.topics || [];
          const Icon = LEVEL_ICON[level];
          return (
            <Card key={level} className="mb-8 overflow-hidden border border-border shadow-sm">
              <div className="p-5 border-b border-border bg-slate-light/50 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className={`flex h-9 w-9 items-center justify-center rounded-lg ${LEVEL_COLOR[level]}`}>
                    <Icon className="h-5 w-5" />
                  </div>
                  <div>
                    <h2 className="font-bold text-navy">{level}</h2>
                    <p className="text-xs text-slate">{t(lang, `grammar.${level.toLowerCase()}.title`, {})}</p>
                  </div>
                </div>
                <Button size="sm" asChild>
                  <button className="text-turk-red">{t(lang, "common.start")}</button>
                </Button>
              </div>
              <div className="p-4 space-y-2">
                {(levelTopics || []).map((topic: string, i: number) => (
                  <div key={i} className="flex items-center justify-between p-3 rounded-lg hover:bg-slate-light cursor-pointer transition-colors group">
                    <div className="flex items-center gap-3">
                      <div className="h-2.5 w-2.5 rounded-full bg-turk-red group-hover:scale-110 transition-transform" />
                      <span className="text-sm font-medium text-navy">{topic}</span>
                    </div>
                    <Separator orientation="vertical" className="h-4" />
                    <span className="text-xs text-slate">{i + 1}</span>
                  </div>
                ))}
              </div>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
