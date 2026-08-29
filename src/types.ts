export type QuestionLevel = 'NHAN_BIET' | 'THONG_HIEU' | 'VAN_DUNG';

export interface Question {
  id: number;
  question: string;
  options: string[];
  answer: number; // 0-indexed (0: A, 1: B, 2: C, 3: D)
  explanation: string;
  level: QuestionLevel;
  levelTitle: string;
  topic: string;
}

export interface StudentInfo {
  name: string;
  className: string;
  teacherName: string;
}

export interface UserAnswerRecord {
  questionId: number;
  questionText: string;
  options: string[];
  userSelected: number;
  correctAnswer: number;
  isCorrect: boolean;
  explanation: string;
  level: QuestionLevel;
  levelTitle: string;
}

export interface LevelStats {
  total: number;
  correct: number;
}
