
export enum Screen {
  Home = 'HOME',
  Game = 'GAME',
  Results = 'RESULTS',
}

export interface Level {
  id: number;
  title: string;
  subtitle: string;
  colorClasses: string;
}

export interface Question {
  text: string;
  answer: number;
}

export interface GameResult {
  level: number;
  score: number;
  totalQuestions: number;
}
