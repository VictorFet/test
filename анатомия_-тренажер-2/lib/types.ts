export interface Option {
  id: number;
  text: string;
  isCorrect: boolean;
}

export interface Question {
  id: number;
  section: string;
  text: string;
  options: Option[];
}

export interface QuizSession {
  currentQuestionIndex: number;
  answers: {
    questionId: number;
    selectedOptionIds: number[];
    isCorrect: boolean;
  }[];
  startTime: number;
  isFinished: boolean;
}
