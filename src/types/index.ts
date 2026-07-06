export type Difficulty = "쉬움" | "보통" | "실무";

export interface LessonStep {
  title: string;
  minutes: number;
  description: string;
  tip?: string;
}

export interface Exercise {
  title: string;
  situation: string;
  task: string;
}

export interface LessonPrompt {
  title: string;
  body: string;
}

export interface ExpectedResult {
  title: string;
  content: string;
}

export interface Lesson {
  id: number;
  title: string;
  duration: string;
  goal: string;
  summary: string;
  outcomes: string[];
  materials: string[];
  teacherScript: string[];
  steps: LessonStep[];
  exercises: Exercise[];
  prompts: LessonPrompt[];
  expectedResults: ExpectedResult[];
  studentTask: string;
  checklist: string[];
  nextPreview: string;
  difficulties: string[];
  easyExplanations: string[];
  cautions: string[];
  faq: { question: string; answer: string }[];
}

export interface PromptItem {
  id: string;
  category: string;
  title: string;
  situation: string;
  body: string;
  difficulty: Difficulty;
  lesson: number;
}

export interface ExampleItem {
  id: string;
  category: string;
  title: string;
  original: string;
  prompt: string;
  result: string;
  tags: string[];
}
