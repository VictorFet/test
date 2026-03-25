"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { motion } from "motion/react";
import { Trophy, Home, RotateCcw, BookOpen, CheckCircle, XCircle } from "lucide-react";
import { getHistory } from "@/lib/store";
import { questions } from "@/lib/data";
import { QuizSession } from "@/lib/types";

export default function ResultsPage() {
  const [state, setState] = useState<{
    lastSession: QuizSession | null;
    mounted: boolean;
  }>({
    lastSession: null,
    mounted: false,
  });

  useEffect(() => {
    const history = getHistory();
    requestAnimationFrame(() => {
      setState({
        lastSession: history.length > 0 ? history[history.length - 1] : null,
        mounted: true,
      });
    });
  }, []);

  if (!state.mounted) return null;
  const { lastSession } = state;
  if (!lastSession) return (
    <div className="text-center space-y-4">
      <h1 className="text-2xl font-bold">Нет данных о сессии</h1>
      <Link href="/" className="btn btn-primary inline-block">На главную</Link>
    </div>
  );

  const total = questions.length;
  let correctCount = 0;

  questions.forEach(q => {
    const userAnswers = lastSession.answers[q.id] || [];
    const correctAnswers = q.options.filter(o => o.isCorrect).map(o => o.id);
    if (JSON.stringify(userAnswers.sort()) === JSON.stringify(correctAnswers.sort())) {
      correctCount++;
    }
  });

  const percentage = Math.round((correctCount / total) * 100);

  return (
    <motion.div 
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      className="space-y-8 text-center"
    >
      <div className="card space-y-6 py-12">
        <div className="w-20 h-20 bg-yellow-100 text-yellow-600 rounded-full flex items-center justify-center mx-auto">
          <Trophy size={40} />
        </div>
        
        <div className="space-y-2">
          <h1 className="text-3xl font-bold">Тест завершен!</h1>
          <p className="text-slate-500">Ваш результат:</p>
        </div>

        <div className="flex justify-center items-baseline gap-2">
          <span className="text-6xl font-black text-blue-600">{correctCount}</span>
          <span className="text-2xl text-slate-300 font-bold">/ {total}</span>
        </div>

        <div className="max-w-xs mx-auto">
          <div className="flex justify-between text-sm font-bold mb-2">
            <span>Успешность</span>
            <span>{percentage}%</span>
          </div>
          <div className="h-3 bg-slate-100 rounded-full overflow-hidden">
            <motion.div 
              initial={{ width: 0 }}
              animate={{ width: `${percentage}%` }}
              className={`h-full ${percentage > 70 ? 'bg-green-500' : percentage > 40 ? 'bg-amber-500' : 'bg-red-500'}`}
            />
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4 max-w-sm mx-auto pt-6">
          <div className="p-4 rounded-2xl bg-green-50 border border-green-100">
            <div className="flex items-center justify-center gap-2 text-green-700 font-bold mb-1">
              <CheckCircle size={16} />
              <span>Верно</span>
            </div>
            <span className="text-2xl font-bold text-green-800">{correctCount}</span>
          </div>
          <div className="p-4 rounded-2xl bg-red-50 border border-red-100">
            <div className="flex items-center justify-center gap-2 text-red-700 font-bold mb-1">
              <XCircle size={16} />
              <span>Ошибки</span>
            </div>
            <span className="text-2xl font-bold text-red-800">{total - correctCount}</span>
          </div>
        </div>
      </div>

      <div className="flex flex-col sm:flex-row gap-4 justify-center">
        <Link href="/quiz" className="btn btn-primary flex items-center justify-center gap-2">
          <RotateCcw size={18} />
          Попробовать снова
        </Link>
        <Link href="/review" className="btn btn-outline flex items-center justify-center gap-2">
          <BookOpen size={18} />
          Разбор ошибок
        </Link>
        <Link href="/" className="btn btn-outline flex items-center justify-center gap-2">
          <Home size={18} />
          На главную
        </Link>
      </div>
    </motion.div>
  );
}
