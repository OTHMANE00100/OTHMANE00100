import { Level } from './types';

export const TOTAL_QUESTIONS = 10;
export const GAME_DURATION_SECONDS = 60;

export const LEVELS: Level[] = [
  { id: 1, title: 'Level 1', subtitle: 'Additions', colorClasses: 'from-green-400 to-green-600' },
  { id: 2, title: 'Level 2', subtitle: 'Soustractions', colorClasses: 'from-blue-400 to-blue-600' },
  { id: 3, title: 'Level 3', subtitle: 'Multiplications', colorClasses: 'from-red-400 to-red-600' },
  { id: 4, title: 'Level 4', subtitle: 'Les 4 opérations', colorClasses: 'from-purple-400 to-purple-600' },
  { id: 5, title: 'Level 5', subtitle: 'Parenthèses', colorClasses: 'from-orange-400 to-orange-600' },
  { id: 6, title: 'Level 6', subtitle: 'Puissances', colorClasses: 'from-pink-400 to-pink-600' },
  { id: 7, title: 'Level 7', subtitle: 'Challenges', colorClasses: 'from-indigo-400 to-indigo-600' },
  { id: 8, title: 'Level 8', subtitle: 'Fractions', colorClasses: 'from-teal-400 to-teal-600' },
  { id: 9, title: 'Level 9', subtitle: 'Équations (x)', colorClasses: 'from-slate-500 to-slate-700' },
  { id: 10, title: 'Level 10', subtitle: 'Méga Challenge', colorClasses: 'from-amber-400 to-yellow-500' },
];
