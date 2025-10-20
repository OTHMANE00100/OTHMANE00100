import React from 'react';
import { Level } from '../types';

interface LevelButtonProps {
  level: Level;
  bestScore: number;
  totalQuestions: number;
  onClick: () => void;
}

const LevelButton: React.FC<LevelButtonProps> = ({ level, bestScore, totalQuestions, onClick }) => {
  return (
    <button
      className={`bg-gradient-to-br ${level.colorClasses} text-white w-full p-6 rounded-2xl text-left font-semibold cursor-pointer transition-all duration-300 ease-in-out shadow-lg hover:-translate-y-1 hover:scale-102 hover:shadow-2xl active:-translate-y-0 active:scale-98 focus:outline-none focus:ring-4 focus:ring-opacity-50 focus:ring-blue-300`}
      onClick={onClick}
    >
      <div className="text-xl">{level.subtitle}</div>
      <div className="text-sm opacity-90 mt-2">Meilleur score: {bestScore}/{totalQuestions}</div>
    </button>
  );
};

export default LevelButton;