import React, { useState, useEffect } from 'react';
import { GameResult } from '../types';
import { storageService } from '../services/storageService';

interface ResultsScreenProps {
  result: GameResult;
  onRestart: () => void;
  onGoHome: () => void;
}

const ResultsScreen: React.FC<ResultsScreenProps> = ({ result, onRestart, onGoHome }) => {
  const [bestScore, setBestScore] = useState(0);
  
  useEffect(() => {
    const previousBest = storageService.getBestScoreForLevel(result.level);
    if (result.score > previousBest) {
      storageService.saveBestScore(result.level, result.score);
      setBestScore(result.score);
    } else {
      setBestScore(previousBest);
    }
  }, [result]);

  return (
    <div className="text-center bg-white p-8 md:p-12 rounded-2xl shadow-xl max-w-md mx-auto">
      <h2 className="text-4xl font-bold mb-4">🎉 Félicitations !</h2>
      <p className="text-lg text-gray-600">Ton score :</p>
      <div className="text-6xl font-bold text-green-500 my-6">
        {result.score} / {result.totalQuestions}
      </div>
      <div className="text-md text-gray-700 mb-8">
        Meilleur score : {bestScore} / {result.totalQuestions}
      </div>
      <div className="flex flex-col sm:flex-row justify-center gap-4">
        {/* Fix: Use ActionButton component instead of regular buttons with an undefined 'action-btn' class. */}
        <ActionButton onClick={onRestart} className="bg-gradient-to-br from-blue-500 to-blue-600">
          Rejouer ce niveau
        </ActionButton>
        <ActionButton onClick={onGoHome} className="bg-gradient-to-br from-gray-500 to-gray-600">
          Retour à l'accueil
        </ActionButton>
      </div>
    </div>
  );
};

// A helper component for action buttons to avoid repetition
const ActionButton: React.FC<{ onClick: () => void; children: React.ReactNode; className?: string }> = ({ onClick, children, className }) => (
  <button 
    onClick={onClick}
    className={`text-white border-none py-3 px-6 rounded-xl text-lg font-semibold cursor-pointer transition-all duration-300 ease-in-out hover:-translate-y-0.5 hover:shadow-lg ${className}`}
  >
    {children}
  </button>
);

// Fix: Add default export to resolve module import error.
export default ResultsScreen;
