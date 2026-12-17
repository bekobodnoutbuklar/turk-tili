"use client";

import { useState, useEffect, useCallback } from "react";
import { useProgress } from "@/components/progress-provider";
import { t, Language } from "@/lib/i18n";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { VOCABULARY, VOCABULARY_CATEGORIES } from "@/content/vocabulary";
import { Search, Star, Clock, Filter, Volume2, Play } from "lucide-react";
import { cn } from "@/lib/utils";

export default function VocabularyPage() {
  const { progress, toggleFavorite, settings } = useProgress();
  const lang = progress.language as Language;
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("all");
  const [view, setView] = useState<"list" | "flashcards">("list");
  const [searchTerm, setSearchTerm] = useState("");

  useEffect(() => {
    if (searchTerm && searchTerm.length > 0) {
      const recent = [searchTerm, ...progress.recentlySearched.filter((s) => s !== searchTerm)].slice(0, 10);
      // can't easily update progress here without setter; skip
    }
  }, [searchTerm, progress.recentlySearched]);

  const filtered = VOCABULARY.filter((v) => {
    const match = query === "" ||
      v.turkish.toLowerCase().includes(query.toLowerCase()) ||
      v.uzbek.toLowerCase().includes(query.toLowerCase()) ||
      v.english.toLowerCase().includes(query.toLowerCase());
    const catMatch = category === "all" || v.category === category;
    return match && catMatch;
  });

  const isFavorite = (id: string) => progress.favoriteWords.includes(id);

  return (
    <div className="px-4 py-6 md:px-8 lg:px-12">
      <div className="max-w-7xl mx-auto">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-2xl font-bold text-navy">{t(lang, "vocabulary.title")}</h1>
            <p className="text-slate">{t(lang, "vocabulary.subtitle")}</p>
          </div>
          <div className="flex gap-2">
            <Button size="sm" variant={view === "list" ? "default" : "outline"} onClick={() => setView("list")}>
              <span className="mr-2">List</span>
            </Button>
            <Button size="sm" variant={view === "flashcards" ? "default" : "outline"} onClick={() => setView("flashcards")}>
              <span className="mr-2">Flashcards</span>
            </Button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-4 space-y-6">
            <Card className="p-4">
              <div className="flex items-center gap-2 mb-4">
                <Search className="h-4 w-4 text-slate" />
                <Input
                  placeholder={t(lang, "vocabulary.searchPlaceholder")}
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  className="flex-1"
                />
              </div>
              <div className="flex gap-2 mb-4">
                <label className="text-xs font-medium text-slate">{t(lang, "vocabulary.categories")}</label>
                <div className="flex gap-2 overflow-x-auto pb-2">
                  <Button size="sm" variant={category === "all" ? "default" : "outline"} onClick={() => setCategory("all")}>
                    {t(lang, "common.all")}
                  </Button>
                  {VOCABULARY_CATEGORIES.map((c) => (
                    <Button key={c} size="sm" variant={category === c ? "default" : "outline"} onClick={() => setCategory(c)}>
                      {c}
                    </Button>
                  ))}
                </div>
              </div>
            </Card>
            <Card className="p-4">
              <div className="flex items-center gap-2 mb-4">
                <Clock className="h-4 w-4 text-slate" />
                <h3 className="font-semibold text-navy text-sm">{t(lang, "vocabulary.recent")}</h3>
              </div>
              <div className="space-y-2">
                {progress.recentlySearched.slice(0, 5).map((w) => (
                  <div key={w} className="flex items-center justify-between p-2 rounded-md hover:bg-slate-light cursor-pointer text-sm">
                    <span>{w}</span>
                    <Star className="h-3 w-3 text-turk-red" />
                  </div>
                ))}
                {progress.recentlySearched.length === 0 && <p className="text-xs text-slate">{t(lang, "vocabulary.noRecent")}</p>}
              </div>
            </Card>
          </div>

          <div className="lg:col-span-8 space-y-6">
            {view === "list" ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {filtered.map((v) => (
                  <Card key={v.id} className="p-4 hover:shadow-md transition-shadow group">
                    <div className="flex items-center justify-between mb-2">
                      <div className="text-xl font-bold text-navy">{v.turkish}</div>
                      <Button size="sm" variant="ghost" onClick={() => toggleFavorite(v.id)} className="p-1.5">
                        <Star className={cn("h-4 w-4", isFavorite(v.id) ? "text-turk-red fill-turk-red" : "text-slate")} />
                      </Button>
                    </div>
                    <div className="flex items-center gap-3 mb-2">
                      <span className="text-sm font-semibold">{v.uzbek}</span>
                      <span className="text-xs text-slate">({v.english})</span>
                    </div>
                    <Badge variant="outline" className="text-xs">{v.level}</Badge>
                    <Badge variant="secondary" className="text-xs">{v.category}</Badge>
                    {v.example && (
                      <div className="mt-3 p-3 rounded-lg bg-slate-light border border-border text-sm">
                        <p className="font-medium text-navy">{v.example}</p>
                        <p className="text-xs text-slate mt-1">{(v.exampleTranslation as Record<string, string> | undefined)?.[lang] || ""}</p>
                      </div>
                    )}
                    <div className="mt-3 flex items-center gap-2">
                      <Button size="sm" variant="outline" className="flex-1" disabled={!settings.soundEnabled}>
                        <Volume2 className="h-3 w-3 mr-1" /> {t(lang, "vocabulary.pronunciation")}
                      </Button>
                    </div>
                  </Card>
                ))}
                {filtered.length === 0 && (
                  <div className="col-span-2 flex flex-col items-center justify-center py-12 text-center">
                    <p className="text-slate">{t(lang, "common.noData")}</p>
                  </div>
                )}
              </div>
            ) : (
              <div className="flex justify-center">
                <div className="w-full max-w-md">
                  {filtered.length > 0 ? (
                    <div className="relative">
                      <Card className="p-8 text-center perspective-1000 min-h-[200px] flex flex-col justify-center">
                        <div className="text-6xl font-bold text-navy">{filtered[0].turkish}</div>
                        <div className="text-xl text-slate mt-2">{filtered[0].uzbek}</div>
                        <div className="text-xs text-turk-red mt-1 uppercase tracking-wider">{filtered[0].category}</div>
                        <Button className="mt-6" onClick={() => {}}>{t(lang, "vocabulary.needPractice")}</Button>
                      </Card>
                      <div className="absolute inset-0 flex items-center justify-center opacity-50">
                        <Play className="h-12 w-12 text-turk-red" />
                      </div>
                    </div>
                  ) : (
                    <div className="flex flex-col items-center justify-center py-16 text-center">
                      <p className="text-slate">{t(lang, "common.noData")}</p>
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
