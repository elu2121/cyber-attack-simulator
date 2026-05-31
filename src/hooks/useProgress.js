import { useState, useEffect } from 'react';

const STORAGE_KEY = 'cyber_lab_progress';

const defaultProgress = {
  completedModules: [],
  activityHistory: [],
  quizHighScore: 0,
  quizAttempts: 0,
};

export function useProgress() {
  const [progress, setProgress] = useState(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      return stored ? { ...defaultProgress, ...JSON.parse(stored) } : defaultProgress;
    } catch {
      return defaultProgress;
    }
  });

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
  }, [progress]);

  function completeModule(moduleId) {
    setProgress((prev) => ({
      ...prev,
      completedModules: prev.completedModules.includes(moduleId)
        ? prev.completedModules
        : [...prev.completedModules, moduleId],
      activityHistory: [
        { type: 'module', moduleId, timestamp: new Date().toISOString() },
        ...prev.activityHistory.slice(0, 49),
      ],
    }));
  }

  function recordQuizAttempt(score, total) {
    const pct = Math.round((score / total) * 100);
    setProgress((prev) => ({
      ...prev,
      quizHighScore: Math.max(prev.quizHighScore, pct),
      quizAttempts: prev.quizAttempts + 1,
      activityHistory: [
        { type: 'quiz', score, total, pct, timestamp: new Date().toISOString() },
        ...prev.activityHistory.slice(0, 49),
      ],
    }));
  }

  function resetProgress() {
    setProgress(defaultProgress);
  }

  return { progress, completeModule, recordQuizAttempt, resetProgress };
}
