export interface GrammarExample {
  english: string;
  afaanOromo: string;
  explanationEn?: string;
  explanationOr?: string;
}

export interface GrammarRule {
  id: string;
  titleEn: string;
  titleOr: string;
  descriptionEn: string;
  descriptionOr: string;
  examples: GrammarExample[];
}

export interface QuizQuestion {
  id: string;
  question: string;
  options: string[];
  correctAnswer: number;
  explanation: string;
  language: "en" | "or";
}

export interface GrammarModule {
  id: string;
  titleEn: string;
  titleOr: string;
  icon: "Book" | "Activity" | "Users" | "Star" | "Zap" | "Globe" | "PenTool" | "Smile";
  rules: GrammarRule[];
  quizzes: QuizQuestion[];
}