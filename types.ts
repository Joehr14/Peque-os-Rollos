export enum AgeGroup {
  Toddler = '2-4',
  Young = '5-7',
  Middle = '8-11',
  Teen = '12-15'
}

export interface QuizQuestion {
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface LessonContent {
  topic: string;
  ageGroup: AgeGroup;
  storyTitle: string;
  storyText: string;
  scriptureReference: string;
  memoryVerse: string;
  memoryVerseReference: string;
  discussionPoints: string[];
  quiz: QuizQuestion[];
  coloringPrompt: string; // Description of the scene to draw/color
  coloringQuestions: string[]; // Questions to answer on the printed sheet
  craftIdea: string;
  illustrationUrl?: string; // Generated felt-style image
}

export interface UserProgress {
  completedLessons: string[];
  points: number;
}