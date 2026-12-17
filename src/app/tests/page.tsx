"use client";

import { useState, useEffect, useCallback } from "react";
import { useProgress } from "@/components/progress-provider";
import { t, Language, Level } from "@/lib/i18n";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { QUESTIONS_BY_LEVEL, QuizQuestion } from "@/content/tests";
import { Check, X, RefreshCw, Clock, HelpCircle } from "lucide-react";

interface TestConfig {
  level: string;
  topic: string;
  count: number;
  difficulty: string;
}

const COUNTS = [5, 10, 15, 20, 30];
const DIFFICULTIES = ["easy", "medium", "hard"];

export default function TestsPage() {
  const { progress, addTestAttempt, addXp } = useProgress();
  const lang = progress.language as Language;
  const [stage, setStage] = useState<"config" | "quiz" | "result">("config");
  const [config, setConfig] = useState<TestConfig>({ level: "A1", topic: "All", count: 10, difficulty: "all" });
  const [questions, setQuestions] = useState<QuizQuestion[]>([]);
  const [current, setCurrent] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [startTime, setStartTime] = useState(0);
  const [resultSaved, setResultSaved] = useState(false);

  const totalSeconds = Math.floor((Date.now() - startTime) / 1000);
  const currentQ = questions[current];
  const isComplete = current >= questions.length;

  // Save result once when entering result stage
  useEffect(() => {
    if (stage === "result" && !resultSaved && questions.length > 0) {
      const correct = Object.values(answers).filter((ans, i) => ans === questions[i]?.correctAnswer).length;
      const incorrect = questions.length - correct;
      const percentage = Math.round((correct / questions.length) * 100);
      addXp(percentage * 10);
      addTestAttempt({
        id: Date.now().toString(),
        level: config.level as Level,
        topic: config.topic,
        questionCount: questions.length,
        score: correct,
        correct,
        incorrect,
        percentage,
        timeSpentSeconds: totalSeconds,
        completedAt: new Date().toISOString(),
        answers: questions.map((q) => ({
          questionId: q.id,
          selectedAnswer: answers[q.id] || null,
          correctAnswer: q.correctAnswer,
          isCorrect: answers[q.id] === q.correctAnswer,
          timeSpentSeconds: 0,
        })),
      });
      setResultSaved(true);
    }
    if (stage !== "result") setResultSaved(false);
  }, [stage, questions, answers, config, resultSaved, addXp, addTestAttempt, totalSeconds]);

  const startTest = useCallback(() => {
    const pool = QUESTIONS_BY_LEVEL[config.level as keyof typeof QUESTIONS_BY_LEVEL] || [];
    let filtered = pool;
    if (config.topic !== "All") filtered = pool.filter((q) => q.topic === config.topic);
    if (config.difficulty !== "all") filtered = filtered.filter((q) => q.difficulty === config.difficulty);
    const shuffled = [...filtered].sort(() => 0.5 - Math.random()).slice(0, config.count);
    const withShuffled = shuffled.map((q) => ({
      ...q,
      options: q.options ? [...q.options].sort(() => 0.5 - Math.random()) : q.options,
    }));
    setQuestions(withShuffled);
    setCurrent(0);
    setAnswers({});
    setStartTime(Date.now());
    setStage("quiz");
  }, [config]);

  if (stage === "config") {
    const topics = [...new Set(QUESTIONS_BY_LEVEL[config.level as keyof typeof QUESTIONS_BY_LEVEL]?.map((q) => q.topic) || ["Alphabet", "Numbers", "Greetings", "Pronouns", "Vocabulary", "Grammar", "Past Tense", "Future Tense", "Conditionals", "Reported Speech", "Passive", "Causative", "Idioms", "Formal Writing", "Writing"])];
    return (
      <div className="px-4 py-6 md:px-8 lg:px-12">
        <div className="max-w-2xl mx-auto">
          <div className="flex items-center gap-2 mb-6">
            <Button variant="ghost" size="sm" asChild><Link href="/dashboard">{t(lang, "common.back")}</Link></Button>
            <h1 className="text-2xl font-bold text-navy">{t(lang, "tests.title")}</h1>
          </div>
          <Card className="p-8">
            <CardHeader>
              <CardTitle className="text-lg">{t(lang, "tests.subtitle")}</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid gap-4">
                <div>
                  <label className="text-sm font-medium text-slate block mb-2">{t(lang, "tests.selectLevel")}</label>
                  <div className="flex gap-2">
                    {["A1", "A2", "B1", "B2", "C1"].map((l) => (
                      <Button key={l} size="sm" variant={config.level === l ? "default" : "outline"} onClick={() => setConfig({ ...config, level: l })}>
                        {l}
                      </Button>
                    ))}
                  </div>
                </div>
                <div>
                  <label className="text-sm font-medium text-slate block mb-2">{t(lang, "tests.selectTopic")}</label>
                  <div className="flex gap-2 flex-wrap">
                    <Button key="all" size="sm" variant={config.topic === "All" ? "default" : "outline"} onClick={() => setConfig({ ...config, topic: "All" })}>
                      {t(lang, "common.all")}
                    </Button>
                    {topics.map((topic) => (
                      <Button key={topic} size="sm" variant={config.topic === topic ? "default" : "outline"} onClick={() => setConfig({ ...config, topic })}>
                        {topic}
                      </Button>
                    ))}
                  </div>
                </div>
                <div>
                  <label className="text-sm font-medium text-slate block mb-2">{t(lang, "tests.questionCount")}</label>
                  <div className="flex gap-2">
                    {COUNTS.map((c) => (
                      <Button key={c} size="sm" variant={config.count === c ? "default" : "outline"} onClick={() => setConfig({ ...config, count: c })}>
                        {c}
                      </Button>
                    ))}
                  </div>
                </div>
                <div>
                  <label className="text-sm font-medium text-slate block mb-2">{t(lang, "tests.difficulty")}</label>
                  <div className="flex gap-2">
                    <Button key="all" size="sm" variant={config.difficulty === "all" ? "default" : "outline"} onClick={() => setConfig({ ...config, difficulty: "all" })}>
                      {t(lang, "common.all")}
                    </Button>
                    {DIFFICULTIES.map((d) => (
                      <Button key={d} size="sm" variant={config.difficulty === d ? "default" : "outline"} onClick={() => setConfig({ ...config, difficulty: d })}>
                        {t(lang, `tests.${d}`)}
                      </Button>
                    ))}
                  </div>
                </div>
              </div>
              <Button className="w-full py-3 bg-turk-red text-white font-semibold shadow-lg hover:bg-red-700" onClick={startTest}>
                {t(lang, "tests.startTest")}
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    );
  }

  if (stage === "result") {
    const correct = Object.values(answers).filter((ans, i) => ans === questions[i]?.correctAnswer).length;
    const incorrect = questions.length - correct;
    const percentage = Math.round((correct / questions.length) * 100);
    const timeSpent = totalSeconds;

    return (
      <div className="px-4 py-6 md:px-8 lg:px-12">
        <div className="max-w-2xl mx-auto">
          <Card className="p-8 text-center">
            <div className="flex items-center justify-center gap-2 text-6xl mb-4">{percentage >= 70 ? "🎉" : "📚"}</div>
            <h2 className="text-3xl font-bold text-navy mb-2">{t(lang, "tests.testFinished")}</h2>
            <div className="text-6xl font-bold text-turk-red mb-2">{percentage}%</div>
            <div className="grid grid-cols-3 gap-4 text-center mb-6">
              <div className="p-4 rounded-xl bg-green-50 border border-green-100">
                <div className="text-xs text-green-600 uppercase tracking-wider">{t(lang, "tests.correctAnswers")}</div>
                <div className="text-2xl font-bold text-green-700">{correct}</div>
              </div>
              <div className="p-4 rounded-xl bg-red-50 border border-red-100">
                <div className="text-xs text-red-600 uppercase tracking-wider">{t(lang, "tests.incorrectAnswers")}</div>
                <div className="text-2xl font-bold text-red-700">{incorrect}</div>
              </div>
              <div className="p-4 rounded-xl bg-blue-50 border border-blue-100">
                <div className="text-xs text-blue-600 uppercase tracking-wider">{t(lang, "tests.timeSpent")}</div>
                <div className="text-2xl font-bold text-blue-700">{timeSpent}s</div>
              </div>
            </div>
            <div className="w-full bg-slate-light rounded-full h-3 mb-6 overflow-hidden">
              <div className="h-full bg-turk-red transition-all duration-1000" style={{ width: `${percentage}%` }} />
            </div>
            <div className="mb-8">
              <h3 className="font-medium text-navy mb-2">{t(lang, "tests.explanation")}</h3>
              <p className="text-slate">{percentage >= 80 ? "Ajoyib! Siz yaxshi natija ko'rgansiz." : percentage >= 60 ? "Yaxshi! Biroq yana amaliyot kerak." : "Davom eting! Sizga muvaffomat tilaymiz."}</p>
            </div>
            <div className="flex gap-3 justify-center">
              <Button onClick={() => setStage("config")}>{t(lang, "tests.retryIncorrect")}</Button>
              <Button variant="outline" onClick={() => setStage("quiz")}>{t(lang, "common.retry")}</Button>
            </div>
          </Card>
        </div>
      </div>
    );
  }

  // quiz stage
  if (isComplete) {
    setStage("result");
    return null;
  }

  const answered = answers[currentQ.id] != null;
  const isCorrect = answers[currentQ.id] === currentQ.correctAnswer;

  return (
    <div className="px-4 py-6 md:px-8 lg:px-12">
      <div className="max-w-2xl mx-auto">
        <div className="flex items-center justify-between mb-6">
          <div>
            <p className="text-sm text-slate">{t(lang, "tests.question")} {current + 1} {t(lang, "tests.of")} {questions.length}</p>
            <Progress value={Math.round(((current + 1) / questions.length) * 100)} className="h-2 mt-2" />
          </div>
          <div className="text-right">
            <p className="text-xs text-slate">{t(lang, "tests.timeSpent")}</p>
            <p className="font-mono text-navy">{Math.floor(totalSeconds / 60)}:{String(totalSeconds % 60).padStart(2, "0")}</p>
          </div>
        </div>

        <Card className="p-8 min-h-[400px]">
          <CardContent>
            <div className="text-center">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-border bg-slate-light text-xs font-medium mb-6">
                <Badge variant="default" className="px-2 py-0.5">{currentQ.level}</Badge>
                <Badge variant="outline" className="px-2 py-0.5">{currentQ.difficulty}</Badge>
              </div>
              <h3 className="text-xl font-bold text-navy mb-6 text-center">{currentQ.prompt[lang]}</h3>
              {currentQ.translation && (
                <p className="text-sm text-slate italic mb-6">{currentQ.translation[lang]}</p>
              )}
              {currentQ.type === "multiple-choice" && (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {currentQ.options?.map((opt: string) => (
                    <Button
                      key={opt}
                      variant={answered ? (answers[currentQ.id] === opt ? (isCorrect ? "success" : "destructive") : "outline") : "outline"}
                      onClick={() => !answered && setAnswers({ ...answers, [currentQ.id]: opt })}
                      className="w-full justify-start text-left py-3 border-2 transition-all"
                      disabled={answered}
                    >
                      {opt}
                    </Button>
                  ))}
                </div>
              )}
              {currentQ.type === "true-false" && (
                <div className="flex gap-4">
                  <Button variant={answered ? (answers[currentQ.id] === "True" ? (isCorrect ? "success" : "destructive") : "outline") : "outline"} onClick={() => !answered && setAnswers({ ...answers, [currentQ.id]: "True" })} className="flex-1 py-4">{t(lang, "common.correct")}</Button>
                  <Button variant={answered ? (answers[currentQ.id] === "False" ? (isCorrect ? "success" : "destructive") : "outline") : "outline"} onClick={() => !answered && setAnswers({ ...answers, [currentQ.id]: "False" })} className="flex-1 py-4">{t(lang, "common.incorrect")}</Button>
                </div>
              )}
            </div>
            {answered && currentQ.explanation && !(
              // explanation shown inline below options for MC; for T/F show below
              true
            ) && (
              <div className="mt-6 p-4 rounded-xl border border-border bg-blue-50">
                <div className="flex items-start gap-2 mb-2">
                  <HelpCircle className="h-4 w-4 text-blue-600 mt-0.5" />
                  <span className="text-sm font-medium text-blue-800">{t(lang, "tests.explanation")}</span>
                </div>
                <p className="text-sm text-blue-700">{currentQ.explanation[lang]}</p>
                <p className="text-sm text-blue-700 mt-1"><span className="font-medium">{t(lang, "tests.correctAnswer")}:</span> {currentQ.correctAnswer}</p>
              </div>
            )}
          </CardContent>
        </Card>

        <div className="mt-6 flex items-center justify-between">
          <Button variant="outline" disabled={current === 0} onClick={() => setCurrent(current - 1)}>
            {t(lang, "common.prev")}
          </Button>
          <div className="text-xs text-slate">{answered ? (isCorrect ? t(lang, "common.correct") : t(lang, "common.incorrect")) : t(lang, "common.selectAnswer")}</div>
          <Button onClick={() => answered ? setCurrent(current + 1) : null} disabled={!answered}>
            {current === questions.length - 1 ? t(lang, "tests.finish") : t(lang, "common.next")}
          </Button>
        </div>
      </div>
    </div>
  );
}
