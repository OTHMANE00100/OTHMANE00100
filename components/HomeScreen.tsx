import React, { useState, useEffect } from 'react';
import { LEVELS, TOTAL_QUESTIONS } from '../constants';
import { storageService } from '../services/storageService';
import LevelButton from './LevelButton';

interface HomeScreenProps {
  onStartLevel: (level: number) => void;
}

const HomeScreen: React.FC<HomeScreenProps> = ({ onStartLevel }) => {
  const [bestScores, setBestScores] = useState<Record<number, number>>({});

  useEffect(() => {
    const scores = storageService.getAllBestScores();
    setBestScores(scores);
  }, []);

  return (
    <div>
      <header className="text-center mb-10">
        <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold text-blue-700 mb-2 text-shadow">Math Trainer</h1>
        <p className="text-lg text-gray-600">by ATMANE ZARKAOUI</p>
      </header>
      <main>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {LEVELS.map((level) => (
            <LevelButton
              key={level.id}
              level={level}
              bestScore={bestScores[level.id] || 0}
              totalQuestions={TOTAL_QUESTIONS}
              onClick={() => onStartLevel(level.id)}
            />
          ))}
        </div>
      </main>
    </div>
  );
};

export default HomeScreen;