"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { motion } from "motion/react";
import { BookOpen, Play, History, RotateCcw } from "lucide-react";
import { getHistory, resetAll } from "@/lib/store";
import { questions } from "@/lib/data";
import { QuizSession } from "@/lib/types";

export default function Home() {
  const [state, setState] = useState<{
    history: QuizSession[];
    mounted: boolean;
  }>({
    history: [],
    mounted: false,
  });

  useEffect(() => {
    const savedHistory = getHistory();
    requestAnimationFrame(() => {
      setState({
        history: savedHistory,
        mounted: true,
      });
    });
  }, []);

  const handleReset = () => {
    if (confirm("Вы уверены, что хотите сбросить весь прогресс и историю?")) {
      resetAll();
      setState(prev => ({ ...prev, history: [] }));
    }
  };

  if (!state.mounted) return null;
  const { history } = state;

  const totalQuestions = questions.length;
  const lastSession = history[history.length - 1];

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-8"
    >
      <header className="text-center space-y-2">
        <h1 className="text-4xl font-bold tracking-tight text-slate-900">
          Анатомия: Тренажер
        </h1>
        <p className="text-slate-500 text-lg">
          Подготовка к экзамену по ЦНС (Спинной и головной мозг)
        </p>
      </header>

      <div className="grid gap-6 md:grid-cols-2">
        <div className="card flex flex-col justify-between">
          <div className="space-y-4">
            <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center text-blue-600">
              <BookOpen size={24} />
            </div>
            <h2 className="text-xl font-semibold">Начать обучение</h2>
            <p className="text-slate-500 text-sm">
              Пройдите все {totalQuestions} вопросов. Прогресс сохраняется автоматически.
            </p>
          </div>
          <Link href="/quiz" className="btn btn-primary mt-6 flex items-center justify-center gap-2">
            <Play size={18} />
            Начать тест
          </Link>
        </div>

        <div className="card flex flex-col justify-between">
          <div className="space-y-4">
            <div className="w-12 h-12 bg-purple-100 rounded-xl flex items-center justify-center text-purple-600">
              <History size={24} />
            </div>
            <h2 className="text-xl font-semibold">Ваша статистика</h2>
            {history.length > 0 ? (
              <div className="space-y-2">
                <p className="text-slate-500 text-sm">
                  Завершено сессий: <span className="font-medium text-slate-900">{history.length}</span>
                </p>
                {lastSession && (
                  <p className="text-slate-500 text-sm">
                    Последний результат: <span className="font-medium text-slate-900">
                      {Object.keys(lastSession.answers).length} / {totalQuestions}
                    </span>
                  </p>
                )}
              </div>
            ) : (
              <p className="text-slate-500 text-sm">
                Вы еще не проходили тесты. Начните первый сеанс!
              </p>
            )}
          </div>
          <div className="flex gap-2 mt-6">
            <Link href="/review" className="btn btn-outline flex-1 flex items-center justify-center gap-2 text-sm">
              Разбор ошибок
            </Link>
            <button 
              onClick={handleReset}
              className="btn btn-outline px-4 text-red-500 hover:text-red-600 hover:bg-red-50"
              title="Сбросить всё"
            >
              <RotateCcw size={18} />
            </button>
          </div>
        </div>
      </div>

      <footer className="text-center pt-8 border-t border-slate-200">
        <p className="text-slate-400 text-xs uppercase tracking-widest font-semibold">
          Медицинский университет • 2026
        </p>
      </footer>
    </motion.div>
  );
}
