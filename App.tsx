import React, { useState, useCallback } from 'react';
import HomeScreen from './components/HomeScreen';
import GameScreen from './components/GameScreen';
import ResultsScreen from './components/ResultsScreen';
import { Screen, GameResult } from './types';

const App: React.FC = () => {
  const [screen, setScreen] = useState<Screen>(Screen.Home);
  const [currentLevel, setCurrentLevel] = useState<number>(1);
  const [lastGameResult, setLastGameResult] = useState<GameResult | null>(null);

  const handleStartLevel = useCallback((level: number) => {
    setCurrentLevel(level);
    setScreen(Screen.Game);
  }, []);

  const handleGameEnd = useCallback((result: GameResult) => {
    setLastGameResult(result);
    setScreen(Screen.Results);
  }, []);

  const handleRestart = useCallback(() => {
    setScreen(Screen.Game);
  }, []);

  const handleGoHome = useCallback(() => {
    setScreen(Screen.Home);
  }, []);
  
  const renderScreen = () => {
    switch (screen) {
      case Screen.Game:
        return <GameScreen level={currentLevel} onGameEnd={handleGameEnd} />;
      case Screen.Results:
        return lastGameResult && <ResultsScreen result={lastGameResult} onRestart={handleRestart} onGoHome={handleGoHome} />;
      case Screen.Home:
      default:
        return <HomeScreen onStartLevel={handleStartLevel} />;
    }
  };

  return (
    <div className="bg-gradient-to-br from-blue-50 via-green-50 to-yellow-50 min-h-screen text-gray-800 flex flex-col">
      <main className="container mx-auto px-4 py-8 max-w-4xl flex-grow">
        {renderScreen()}
      </main>
      <footer className="text-center py-6 text-gray-500 text-sm">
        👨‍🏫 Created by ATMANE ZARKAOUI – Math Trainer 2025
      </footer>
    </div>
  );
};

export default App;