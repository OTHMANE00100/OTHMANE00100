import { LEVELS } from '../constants';

const BEST_SCORE_PREFIX = 'mathTrainer_bestScore_level_';

const getBestScoreForLevel = (level: number): number => {
  try {
    const score = localStorage.getItem(`${BEST_SCORE_PREFIX}${level}`);
    return score ? parseInt(score, 10) : 0;
  } catch (error) {
    console.error("Failed to get best score from localStorage", error);
    return 0;
  }
};

const saveBestScore = (level: number, score: number): void => {
  try {
    const currentBest = getBestScoreForLevel(level);
    if (score > currentBest) {
      localStorage.setItem(`${BEST_SCORE_PREFIX}${level}`, score.toString());
    }
  } catch (error) {
    console.error("Failed to save best score to localStorage", error);
  }
};

const getAllBestScores = (): Record<number, number> => {
    const scores: Record<number, number> = {};
    LEVELS.forEach(level => {
        scores[level.id] = getBestScoreForLevel(level.id);
    });
    return scores;
}


export const storageService = {
  getBestScoreForLevel,
  saveBestScore,
  getAllBestScores,
};
