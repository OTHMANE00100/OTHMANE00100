import React, { useState, useEffect, useRef, useCallback } from 'react';
import { GameResult, Question } from '../types';
import { gameLogic } from '../services/gameLogic';
import { LEVELS, TOTAL_QUESTIONS, GAME_DURATION_SECONDS } from '../constants';

interface GameScreenProps {
  level: number;
  onGameEnd: (result: GameResult) => void;
}

const GameScreen: React.FC<GameScreenProps> = ({ level, onGameEnd }) => {
  const [question, setQuestion] = useState<Question | null>(null);
  const [score, setScore] = useState(0);
  const [questionNumber, setQuestionNumber] = useState(1);
  const [timeLeft, setTimeLeft] = useState(GAME_DURATION_SECONDS);
  const [userAnswer, setUserAnswer] = useState('');
  const [feedback, setFeedback] = useState<{ type: 'correct' | 'incorrect'; message: string } | null>(null);
  const [isAnswered, setIsAnswered] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const levelInfo = LEVELS.find(l => l.id === level);

  const nextQuestion = useCallback(() => {
    if (questionNumber >= TOTAL_QUESTIONS) {
      onGameEnd({ level, score, totalQuestions: TOTAL_QUESTIONS });
    } else {
      setQuestionNumber(prev => prev + 1);
      setQuestion(gameLogic.generateQuestionForLevel(level));
      setUserAnswer('');
      setFeedback(null);
      setIsAnswered(false);
      inputRef.current?.focus();
    }
  }, [questionNumber, level, score, onGameEnd]);
  
  const endGame = useCallback(() => {
     onGameEnd({ level, score, totalQuestions: TOTAL_QUESTIONS });
  },[level, score, onGameEnd]);


  useEffect(() => {
    setQuestion(gameLogic.generateQuestionForLevel(level));
    inputRef.current?.focus();
  }, [level]);

  useEffect(() => {
    if (timeLeft <= 0) {
      endGame();
      return;
    }
    const timer = setInterval(() => {
      setTimeLeft(prev => prev - 1);
    }, 1000);
    return () => clearInterval(timer);
  }, [timeLeft, endGame]);

  const handleAnswerSubmit = (e?: React.FormEvent) => {
    e?.preventDefault();
    if (isAnswered || !question) return;

    const answerNum = parseFloat(userAnswer);
    if (isNaN(answerNum)) {
        setFeedback({ type: 'incorrect', message: "Veuillez entrer un nombre valide." });
        return;
    }

    setIsAnswered(true);
    if (Math.abs(answerNum - question.answer) < 0.01) {
      setScore(prev => prev + 1);
      setFeedback({ type: 'correct', message: "👍 Bonne réponse !" });
    } else {
      setFeedback({ type: 'incorrect', message: `❌ Mauvaise réponse. La réponse était ${question.answer}` });
    }

    setTimeout(() => {
      nextQuestion();
    }, 1500);
  };
  
  const timeProgress = ((GAME_DURATION_SECONDS - timeLeft) / GAME_DURATION_SECONDS) * 100;

  return (
    <div className="text-center">
      <div className="flex flex-col md:flex-row justify-between items-center mb-6 gap-4">
        <h2 className="text-2xl font-bold">{levelInfo?.subtitle}</h2>
        <div className="w-full md:flex-1 bg-gray-200 rounded-full h-3 overflow-hidden">
          <div 
            className="bg-gradient-to-r from-green-500 to-lime-500 h-full transition-all duration-1000 linear" 
            style={{ width: `${timeProgress}%`}}
          ></div>
        </div>
        <div className="bg-red-500 text-white py-2 px-5 rounded-full text-xl font-bold shadow-md">{timeLeft}s</div>
      </div>
      
      {gameLogic.getHintForLevel(level) && (
        <div className="bg-yellow-100 border-l-4 border-yellow-500 text-yellow-800 p-4 rounded-md my-6 text-left">
            {gameLogic.getHintForLevel(level)}
        </div>
      )}

      <div className="bg-white p-6 sm:p-10 rounded-2xl shadow-xl my-8 max-w-2xl mx-auto transition-transform duration-300 transform">
        <div className="text-3xl sm:text-4xl font-bold text-gray-700 mb-6 h-16 flex items-center justify-center">
          {question?.text}
        </div>
        <form onSubmit={handleAnswerSubmit}>
          <input
            ref={inputRef}
            type="number"
            step="any"
            value={userAnswer}
            onChange={(e) => setUserAnswer(e.target.value)}
            placeholder="?"
            disabled={isAnswered}
            className="text-2xl p-4 border-4 border-gray-200 rounded-xl w-40 sm:w-48 text-center mx-auto block transition-colors duration-300 focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-300 disabled:bg-gray-100"
          />
          <button type="submit" disabled={isAnswered} className="mt-4 bg-gradient-to-br from-green-500 to-green-600 text-white border-none py-3 px-10 rounded-xl text-lg font-semibold cursor-pointer transition-all duration-300 ease-in-out hover:-translate-y-0.5 hover:shadow-lg disabled:opacity-50 disabled:cursor-not-allowed">
            Vérifier
          </button>
        </form>
        {feedback && (
          <div className={`mt-5 p-4 rounded-lg font-semibold text-lg ${feedback.type === 'correct' ? 'bg-blue-100 text-blue-800 border-2 border-blue-300' : 'bg-red-100 text-red-800 border-2 border-red-300'}`}>
            {feedback.message}
          </div>
        )}
      </div>

      <div className="flex justify-around text-lg">
        <p>Question: <span className="font-bold">{questionNumber} / {TOTAL_QUESTIONS}</span></p>
        <p>Score: <span className="font-bold">{score} / {TOTAL_QUESTIONS}</span></p>
      </div>
    </div>
  );
};

export default GameScreen;
