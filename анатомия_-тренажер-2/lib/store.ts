import { QuizSession } from "./types";

const HISTORY_KEY = "anatomy_quiz_history";
const CURRENT_SESSION_KEY = "anatomy_quiz_current";

export const getHistory = (): QuizSession[] => {
  if (typeof window === "undefined") return [];
  const data = localStorage.getItem(HISTORY_KEY);
  return data ? JSON.parse(data) : [];
};

export const saveHistory = (session: QuizSession) => {
  if (typeof window === "undefined") return;
  const history = getHistory();
  history.push(session);
  localStorage.setItem(HISTORY_KEY, JSON.stringify(history));
};

export const getQuizSession = (): QuizSession | null => {
  if (typeof window === "undefined") return null;
  const data = localStorage.getItem(CURRENT_SESSION_KEY);
  return data ? JSON.parse(data) : null;
};

export const saveQuizSession = (session: QuizSession) => {
  if (typeof window === "undefined") return;
  localStorage.setItem(CURRENT_SESSION_KEY, JSON.stringify(session));
};

export const clearQuizSession = () => {
  if (typeof window === "undefined") return;
  localStorage.removeItem(CURRENT_SESSION_KEY);
};

export const resetAll = () => {
  if (typeof window === "undefined") return;
  localStorage.removeItem(HISTORY_KEY);
  localStorage.removeItem(CURRENT_SESSION_KEY);
};
