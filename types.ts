export interface Question {
  id: number;
  question: string;
  options: {
    A: string;
    B: string;
    C: string;
    D: string;
  };
  correctAnswer: 'A' | 'B' | 'C' | 'D';
  explanation: string;
}

export interface User {
  id: string;
  name: string;
  className: string;
  status: 'online' | 'taking_quiz' | 'finished';
  score?: number;
  joinedAt: number;
  submittedAt?: number;
}

export interface QuizSubmission {
  userId: string;
  answers: Record<number, string>; // questionId -> selectedOption
  score: number;
  totalQuestions: number;
}

export type ViewState = 'login' | 'quiz' | 'result' | 'admin';

export interface AdminStats {
  totalUsers: number;
  activeUsers: number;
  completedUsers: number;
  averageScore: number;
}