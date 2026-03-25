"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "motion/react";
import { ChevronRight, ChevronLeft, Check, X, RotateCcw, Home, Info } from "lucide-react";
import { questions } from "@/lib/data";
import { getQuizSession, saveQuizSession, clearQuizSession, saveHistory } from "@/lib/store";
import { QuizSession, Question } from "@/lib/types";
import { cn } from "@/lib/utils";

export default function QuizPage() {
  const router = useRouter();
  const [session, setSession] = useState<QuizSession | null>(null);
  const [selectedIds, setSelectedIds] = useState<number[]>([]);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isCorrect, setIsCorrect] = useState(false);

  // Load session on mount
  useEffect(() => {
    const savedSession = getQuizSession();
    requestAnimationFrame(() => {
      if (savedSession && !savedSession.isFinished) {
        setSession(savedSession);
      } else {
        const newSession: QuizSession = {
          currentQuestionIndex: 0,
          answers: [],
          startTime: Date.now(),
          isFinished: false,
        };
        setSession(newSession);
        saveQuizSession(newSession);
      }
    });
  }, []);

  if (!session) return null;

  const currentQuestion = questions[session.currentQuestionIndex];
  const progress = ((session.currentQuestionIndex + 1) / questions.length) * 100;

  const toggleOption = (optionId: number) => {
    if (isSubmitted) return;
    setSelectedIds((prev) =>
      prev.includes(optionId)
        ? prev.filter((id) => id !== optionId)
        : [...prev, optionId]
    );
  };

  const handleSubmit = () => {
    if (selectedIds.length === 0 || isSubmitted) return;

    const correctOptionIds = currentQuestion.options
      .filter((o) => o.isCorrect)
      .map((o) => o.id);

    const isAllCorrect =
      selectedIds.length === correctOptionIds.length &&
      selectedIds.every((id) => correctOptionIds.includes(id));

    setIsCorrect(isAllCorrect);
    setIsSubmitted(true);

    const updatedSession: QuizSession = {
      ...session,
      answers: [
        ...session.answers,
        {
          questionId: currentQuestion.id,
          selectedOptionIds: selectedIds,
          isCorrect: isAllCorrect,
        },
      ],
    };

    setSession(updatedSession);
    saveQuizSession(updatedSession);
  };

  const handleNext = () => {
    if (session.currentQuestionIndex + 1 < questions.length) {
      const nextSession = {
        ...session,
        currentQuestionIndex: session.currentQuestionIndex + 1,
      };
      setSession(nextSession);
      saveQuizSession(nextSession);
      setSelectedIds([]);
      setIsSubmitted(false);
    } else {
      const finishedSession = {
        ...session,
        isFinished: true,
      };
      saveHistory(finishedSession);
      clearQuizSession();
      router.push("/");
    }
  };

  return (
    <div className="space-y-8">
      {/* Header & Progress */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <button
            onClick={() => router.push("/")}
            className="p-2 hover:bg-slate-200 rounded-full transition-colors"
          >
            <Home className="w-5 h-5" />
          </button>
          <div className="text-sm font-medium text-slate-500">
            Вопрос {session.currentQuestionIndex + 1} из {questions.length}
          </div>
          <div className="w-9" /> {/* Spacer */}
        </div>
        <div className="h-2 w-full bg-slate-200 rounded-full overflow-hidden">
          <motion.div
            className="h-full bg-blue-500"
            initial={{ width: 0 }}
            animate={{ width: `${progress}%` }}
            transition={{ duration: 0.5 }}
          />
        </div>
      </div>

      {/* Question Card */}
      <AnimatePresence mode="wait">
        <motion.div
          key={currentQuestion.id}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -20 }}
          className="bg-white rounded-2xl p-6 shadow-sm border border-slate-200 space-y-6"
        >
          <div className="space-y-2">
            <span className="text-xs font-bold text-blue-600 uppercase tracking-wider">
              {currentQuestion.section}
            </span>
            <h2 className="text-xl font-semibold leading-tight">
              {currentQuestion.text}
            </h2>
          </div>

          <div className="space-y-3">
            {currentQuestion.options.map((option) => {
              const isSelected = selectedIds.includes(option.id);
              const isCorrectOption = option.isCorrect;
              
              let statusClass = "border-slate-200 hover:border-blue-300 hover:bg-blue-50";
              if (isSelected) statusClass = "border-blue-500 bg-blue-50 ring-1 ring-blue-500";
              
              if (isSubmitted) {
                if (isCorrectOption) {
                  statusClass = "border-green-500 bg-green-50 ring-1 ring-green-500";
                } else if (isSelected && !isCorrectOption) {
                  statusClass = "border-red-500 bg-red-50 ring-1 ring-red-500";
                } else {
                  statusClass = "border-slate-200 opacity-50";
                }
              }

              return (
                <button
                  key={option.id}
                  onClick={() => toggleOption(option.id)}
                  disabled={isSubmitted}
                  className={cn(
                    "w-full text-left p-4 rounded-xl border-2 transition-all duration-200 flex items-start gap-3 group",
                    statusClass
                  )}
                >
                  <div className={cn(
                    "mt-0.5 w-5 h-5 rounded border-2 flex items-center justify-center shrink-0 transition-colors",
                    isSelected ? "bg-blue-500 border-blue-500" : "border-slate-300",
                    isSubmitted && isCorrectOption && "bg-green-500 border-green-500",
                    isSubmitted && isSelected && !isCorrectOption && "bg-red-500 border-red-500"
                  )}>
                    {(isSelected || (isSubmitted && isCorrectOption)) && (
                      <Check className="w-3.5 h-3.5 text-white" strokeWidth={4} />
                    )}
                  </div>
                  <span className="text-slate-700 font-medium">{option.text}</span>
                </button>
              );
            })}
          </div>

          <div className="pt-4 flex items-center justify-between gap-4">
            {!isSubmitted ? (
              <button
                onClick={handleSubmit}
                disabled={selectedIds.length === 0}
                className="w-full py-4 bg-blue-600 text-white rounded-xl font-bold hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all shadow-lg shadow-blue-200 active:scale-[0.98]"
              >
                Ответить
              </button>
            ) : (
              <div className="w-full space-y-4">
                <div className={cn(
                  "p-4 rounded-xl flex items-center gap-3",
                  isCorrect ? "bg-green-100 text-green-800" : "bg-red-100 text-red-800"
                )}>
                  {isCorrect ? (
                    <>
                      <Check className="w-5 h-5" />
                      <span className="font-bold">Правильно!</span>
                    </>
                  ) : (
                    <>
                      <X className="w-5 h-5" />
                      <span className="font-bold">Неверно. Посмотрите правильные ответы.</span>
                    </>
                  )}
                </div>
                <button
                  onClick={handleNext}
                  className="w-full py-4 bg-slate-900 text-white rounded-xl font-bold hover:bg-slate-800 transition-all flex items-center justify-center gap-2 active:scale-[0.98]"
                >
                  {session.currentQuestionIndex + 1 === questions.length ? "Завершить" : "Далее"}
                  <ChevronRight className="w-5 h-5" />
                </button>
              </div>
            )}
          </div>
        </motion.div>
      </AnimatePresence>

      <div className="flex items-center gap-2 text-slate-400 text-sm justify-center">
        <Info className="w-4 h-4" />
        <span>Выберите все подходящие варианты</span>
      </div>
    </div>
  );
}
