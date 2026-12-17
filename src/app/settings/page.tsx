"use client";

import { useProgress } from "@/components/progress-provider";
import { t, Language, LANGUAGES } from "@/lib/i18n";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Separator } from "@/components/ui/separator";
import { Globe, Bell, Volume2, Play, User, Save, RefreshCw } from "lucide-react";
import { cn } from "@/lib/utils";

export default function SettingsPage() {
  const { progress, updateProgress, setLanguage, settings, updateSettings } = useProgress();
  const lang = progress.language as Language;

  return (
    <div className="px-4 py-6 md:px-8 lg:px-12">
      <div className="max-w-2xl mx-auto">
        <h1 className="text-2xl font-bold text-navy mb-8">{t(lang, "settings.title")}</h1>

        <Card className="mb-6 p-6">
          <h2 className="font-bold text-navy mb-4">{t(lang, "settings.language")}</h2>
          <p className="text-slate text-sm mb-4">{t(lang, "common.persistLanguage") || "Tilni tanlang va u saqlanadi."}</p>
          <div className="grid grid-cols-3 gap-2">
            {Object.entries(LANGUAGES).map(([key, info]) => (
              <Button
                key={key}
                onClick={() => setLanguage(key as Language)}
                className={cn(
                  "px-4 py-3 text-sm font-medium transition-colors",
                  progress.language === key ? "bg-turk-red text-white" : "bg-slate-light text-navy hover:bg-slate/200",
                )}
              >
                {info.label}
              </Button>
            ))}
          </div>
        </Card>

        <Card className="mb-6 p-6">
          <h2 className="font-bold text-navy mb-4">{t(lang, "settings.account")}</h2>
          <div className="space-y-3">
            <div className="flex items-center justify-between p-3 rounded-lg bg-slate-light">
              <div className="flex items-center gap-3">
                <div className="flex h-8 w-8 items-center justify-center rounded-full bg-turk-red/10 text-turk-red">
                  <User className="h-4 w-4" />
                </div>
                <div>
                  <p className="text-sm font-medium text-navy">{progress.userId || t(lang, "common.guest")}</p>
                  <p className="text-xs text-slate">{t(lang, "settings.guestMode")}</p>
                </div>
              </div>
              <Button size="sm" asChild>
                <button className="text-turk-red">{t(lang, "settings.login")}</button>
              </Button>
            </div>
          </div>
        </Card>

        <Card className="mb-6 p-6">
          <h2 className="font-bold text-navy mb-4">{t(lang, "settings.data")}</h2>
          <div className="space-y-3">
            <Button variant="outline" size="sm" className="w-full justify-start text-left" onClick={() => {}}>
              <Save className="h-4 w-4 mr-2" /> {t(lang, "settings.exportData")}
            </Button>
            <Button variant="outline" size="sm" className="w-full justify-start text-left" onClick={() => {}}>
              <RefreshCw className="h-4 w-4 mr-2" /> {t(lang, "settings.importData")}
            </Button>
            <Button variant="destructive" size="sm" className="w-full justify-start text-left" onClick={() => {}}>
              {t(lang, "settings.clearData")}
            </Button>
          </div>
        </Card>

        <Card className="p-6">
          <h2 className="font-bold text-navy mb-4">{t(lang, "settings.version")}</h2>
          <p className="text-sm text-slate">v1.0.0</p>
        </Card>
      </div>
    </div>
  );
}
