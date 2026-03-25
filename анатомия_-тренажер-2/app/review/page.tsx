"use client";

import { useState, useEffect, useMemo } from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "motion/react";
import { ChevronLeft, Check, X, Search, Filter, AlertCircle, Home } from "lucide-react";
import { questions } from "@/lib/data";
import { getHistory } from "@/lib/store";
import { QuizSession, Question } from "@/lib/types";
import { cn } from "@/lib/utils";

export default function ReviewPage() {
  const router = useRouter();
  const [history, setHistory] = useState<QuizSession[]>([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [showOnlyMistakes, setShowOnlyMistakes] = useState(false);
  const [selectedSection, setSelectedSection] = useState<string>("Все");

  useEffect(() => {
    const savedHistory = getHistory();
    requestAnimationFrame(() => {
      setHistory(savedHistory);
    });
  }, []);

  const lastSession = history.length > 0 ? history[history.length - 1] : null;

  const sections = useMemo(() => {
    const s = new Set(questions.map((q) => q.section));
    return ["Все", ...Array.from(s)];
  }, []);

  const filteredQuestions = useMemo(() => {
    return questions.filter((q) => {
      const matchesSearch = q.text.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesSection = selectedSection === "Все" || q.section === selectedSection;
      
      if (showOnlyMistakes && lastSession) {
        const answer = lastSession.answers.find((a) => a.questionId === q.id);
        return matchesSearch && matchesSection && answer && !answer.isCorrect;
      }
      
      return matchesSearch && matchesSection;
    });
  }, [searchQuery, selectedSection, showOnlyMistakes, lastSession]);

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex items-center justify-between">
        <button
          onClick={() => router.push("/")}
          className="flex items-center gap-2 text-slate-500 hover:text-slate-900 transition-colors font-medium"
        >
          <ChevronLeft className="w-5 h-5" />
          Назад
        </button>
        <h1 className="text-2xl font-bold">Разбор вопросов</h1>
        <div className="w-12" />
      </div>

      {/* Filters */}
      <div className="bg-white p-4 rounded-2xl shadow-sm border border-slate-200 space-y-4">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
          <input
            type="text"
            placeholder="Поиск по вопросам..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all"
          />
        </div>
        
        <div className="flex flex-wrap gap-2">
          {sections.map((section) => (
            <button
              key={section}
              onClick={() => setSelectedSection(section)}
              className={cn(
                "px-4 py-2 rounded-full text-sm font-medium transition-all",
                selectedSection === section
                  ? "bg-blue-600 text-white"
                  : "bg-slate-100 text-slate-600 hover:bg-slate-200"
              )}
            >
              {section}
            </button>
          ))}
        </div>

        {lastSession && (
          <label className="flex items-center gap-3 cursor-pointer group">
            <div
              onClick={() => setShowOnlyMistakes(!showOnlyMistakes)}
              className={cn(
                "w-12 h-6 rounded-full transition-all relative",
                showOnlyMistakes ? "bg-red-500" : "bg-slate-200"
              )}
            >
              <div className={cn(
                "absolute top-1 w-4 h-4 bg-white rounded-full transition-all",
                showOnlyMistakes ? "left-7" : "left-1"
              )} />
            </div>
            <span className="text-sm font-medium text-slate-700">
              Показать только ошибки последнего теста
            </span>
          </label>
        )}
      </div>

      {/* Questions List */}
      <div className="space-y-6">
        {filteredQuestions.length === 0 ? (
          <div className="text-center py-12 space-y-4">
            <div className="w-16 h-16 bg-slate-100 rounded-full flex items-center justify-center mx-auto">
              <AlertCircle className="w-8 h-8 text-slate-400" />
            </div>
            <p className="text-slate-500 font-medium">Вопросы не найдены</p>
          </div>
        ) : (
          filteredQuestions.map((q, idx) => {
            const answer = lastSession?.answers.find((a) => a.questionId === q.id);
            const isMistake = answer && !answer.isCorrect;

            return (
              <motion.div
                key={q.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.05 }}
                className={cn(
                  "bg-white rounded-2xl p-6 shadow-sm border transition-all",
                  isMistake ? "border-red-200 ring-1 ring-red-100" : "border-slate-200"
                )}
              >
                <div className="flex items-start justify-between gap-4 mb-4">
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-bold text-blue-600 uppercase tracking-wider">
                        {q.section}
                      </span>
                      {isMistake && (
                        <span className="text-[10px] font-bold bg-red-100 text-red-600 px-2 py-0.5 rounded uppercase">
                          Ошибка
                        </span>
                      )}
                    </div>
                    <h3 className="text-lg font-semibold leading-tight">{q.text}</h3>
                  </div>
                </div>

                <div className="grid gap-2">
                  {q.options.map((option) => {
                    const wasSelected = answer?.selectedOptionIds.includes(option.id);
                    const isCorrect = option.isCorrect;

                    return (
                      <div
                        key={option.id}
                        className={cn(
                          "p-3 rounded-xl border flex items-center gap-3 text-sm transition-all",
                          isCorrect 
                            ? "bg-green-50 border-green-200 text-green-800" 
                            : wasSelected 
                              ? "bg-red-50 border-red-200 text-red-800"
                              : "bg-white border-slate-100 text-slate-600"
                        )}
                      >
                        <div className={cn(
                          "w-5 h-5 rounded flex items-center justify-center shrink-0",
                          isCorrect ? "bg-green-500 text-white" : wasSelected ? "bg-red-500 text-white" : "bg-slate-100 text-slate-400"
                        )}>
                          {isCorrect ? <Check className="w-3 h-3" strokeWidth={4} /> : wasSelected ? <X className="w-3 h-3" strokeWidth={4} /> : null}
                        </div>
                        <span className="font-medium">{option.text}</span>
                        {isCorrect && <span className="ml-auto text-[10px] font-bold uppercase text-green-600">Верно</span>}
                      </div>
                    );
                  })}
                </div>
              </motion.div>
            );
          })
        )}
      </div>
      
      <div className="flex justify-center pt-4">
        <button
          onClick={() => router.push("/")}
          className="flex items-center gap-2 px-6 py-3 bg-slate-900 text-white rounded-xl font-bold hover:bg-slate-800 transition-all active:scale-[0.98]"
        >
          <Home className="w-5 h-5" />
          На главную
        </button>
      </div>
    </div>
  );
}
