export type NavigationTab = 
  | 'dashboard' 
  | 'prose' 
  | 'poetry' 
  | 'supp' 
  | 'reading' 
  | 'grammar' 
  | 'writing' 
  | 'pyq' 
  | 'questions' 
  | 'mock' 
  | 'progress';

export interface Chapter {
  id: string;
  title: string;
  author: string;
  category: 'prose' | 'poetry' | 'supplementary';
  number: number;
  overview: string;
  objectives: string[];
  context: string;
  explanation: string;
  stanzaOrParagraphs: { heading: string; text: string }[];
  vocabulary: { word: string; meaning: string }[];
  themes: string[];
  characterAnalysis?: { name: string; traits: string[]; description: string }[];
  literaryDevices?: { device: string; explanation: string; example: string }[];
  ncertQuestions: { question: string; answer: string }[];
  pyqs: { year: string; question: string; marks: number; type: string }[];
  competencyQuestions: { question: string; options?: string[]; answer: string; explanation: string }[];
  mcqs: { id: number; question: string; options: string[]; correctIndex: number; explanation: string }[];
  summary: string;
}

export interface GrammarTopic {
  id: string;
  title: string;
  description: string;
  concept: string;
  rules: string[];
  examples: { incorrect?: string; correct: string; explanation: string }[];
  commonMistakes: string[];
  exercises: {
    id: number;
    type: 'mcq' | 'fill' | 'editing';
    question: string;
    options?: string[];
    correctAnswer: string;
    explanation: string;
  }[];
}

export interface WritingModule {
  id: string;
  title: string;
  formatDescription: string;
  markingScheme: { criteria: string; marks: number; description: string }[];
  structure: { step: string; detail: string }[];
  examples: { title: string; prompt: string; sample: string; breakdown: string[] }[];
  practicePrompts: { id: number; prompt: string; hints: string[] }[];
}

export interface ReadingPassage {
  id: string;
  title: string;
  type: 'discursive' | 'case-based';
  passage: string;
  source: string;
  questions: {
    id: number;
    question: string;
    options: string[];
    correctIndex: number;
    explanation: string;
  }[];
}

export interface QuestionBankItem {
  id: string;
  chapterId: string;
  chapterTitle: string;
  section: 'prose' | 'poetry' | 'supplementary' | 'grammar' | 'reading' | 'writing';
  type: 'MCQ' | 'VSA' | 'SA' | 'LA' | 'Extract' | 'Competency';
  marks: number;
  difficulty: 'Easy' | 'Medium' | 'Hard';
  question: string;
  options?: string[];
  answer: string;
  explanation: string;
  isPyq?: boolean;
  pyqYear?: string;
}

export interface MockExam {
  id: string;
  title: string;
  type: 'Foundation' | 'Competency' | 'Board Simulation 2027';
  durationMinutes: number;
  totalMarks: number;
  description: string;
  instructions: string[];
  sections: {
    name: string;
    marks: number;
    description: string;
    questions: {
      id: string;
      number: number;
      question: string;
      type: 'mcq' | 'subjective';
      options?: string[];
      correctAnswer?: number;
      marks: number;
      passage?: string;
    }[];
  }[];
}

export interface UserProgress {
  completedChapters: string[]; // chapter IDs
  bookmarkedQuestions: string[]; // question IDs
  quizScores: { quizId: string; score: number; total: number; date: string }[];
  mockScores: { examId: string; score: number; total: number; timeSpent: number; date: string }[];
  grammarCompleted: string[];
  writingCompleted: string[];
}
