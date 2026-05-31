import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import ModuleLayout from '../components/ModuleLayout';
import { quizQuestions } from '../data/quizQuestions';
import { useProgress } from '../hooks/useProgress';

export default function SecurityQuiz() {
  const [current, setCurrent] = useState(0);
  const [selected, setSelected] = useState(null);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);
  const { recordQuizAttempt, completeModule } = useProgress();

  const q = quizQuestions[current];

  function handleSelect(i) {
    if (selected !== null) return;
    setSelected(i);
    if (i === q.answer) setScore((s) => s + 1);
  }

  function handleNext() {
    if (current + 1 >= quizQuestions.length) {
      setFinished(true);
      recordQuizAttempt(score + (selected === q.answer ? 1 : 0), quizQuestions.length);
      completeModule('quiz');
    } else {
      setCurrent((c) => c + 1);
      setSelected(null);
    }
  }

  function handleRestart() {
    setCurrent(0);
    setSelected(null);
    setScore(0);
    setFinished(false);
  }

  const finalScore = score + (selected === q?.answer && finished ? 0 : 0);
  const pct = Math.round((score / quizQuestions.length) * 100);

  if (finished) {
    return (
      <ModuleLayout title="Security Quiz" icon="🧠">
        <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }}
          className="bg-gray-800 border border-gray-700 rounded-2xl p-8 text-center">
          <div className="text-6xl mb-4">{pct >= 80 ? '🏆' : pct >= 60 ? '👍' : '📚'}</div>
          <h2 className="text-2xl font-bold text-white mb-2">Quiz Complete!</h2>
          <p className="text-gray-400 mb-2">You scored <span className="text-green-400 font-bold text-2xl">{score}/{quizQuestions.length}</span></p>
          <p className="text-gray-400 mb-1">Percentage: <span className={`font-bold ${pct >= 80 ? 'text-green-400' : pct >= 60 ? 'text-yellow-400' : 'text-red-400'}`}>{pct}%</span></p>
          <p className={`text-sm font-bold mb-6 ${pct >= 60 ? 'text-green-400' : 'text-red-400'}`}>{pct >= 60 ? '✅ PASS' : '❌ FAIL'}</p>
          <p className="text-gray-400 text-sm mb-6">{pct >= 80 ? 'Excellent! You have strong cybersecurity knowledge.' : pct >= 60 ? 'Good effort! Review the modules to improve further.' : 'Keep studying — revisit the attack modules to strengthen your knowledge.'}</p>
          <button onClick={handleRestart} className="bg-indigo-600 hover:bg-indigo-500 text-white font-semibold px-6 py-2 rounded-xl transition-colors">
            Try Again
          </button>
        </motion.div>
      </ModuleLayout>
    );
  }

  return (
    <ModuleLayout title="Security Quiz" icon="🧠">
      {/* Progress */}
      <div className="flex items-center justify-between mb-4">
        <span className="text-sm text-gray-400">Question {current + 1} of {quizQuestions.length}</span>
        <div className="flex items-center gap-3">
          <span className="text-xs text-gray-500 bg-gray-800 px-2 py-1 rounded-full">{q.topic}</span>
          <span className="text-sm font-bold text-green-400">Score: {score}</span>
        </div>
      </div>
      <div className="h-1.5 bg-gray-700 rounded-full mb-6 overflow-hidden">
        <motion.div className="h-1.5 bg-indigo-500 rounded-full" animate={{ width: `${((current) / quizQuestions.length) * 100}%` }} />
      </div>

      <AnimatePresence mode="wait">
        <motion.div key={current} initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}>
          <div className="bg-gray-800 border border-gray-700 rounded-2xl p-5 mb-4">
            <p className="text-white font-semibold text-base leading-relaxed">{q.question}</p>
          </div>

          <div className="space-y-2 mb-4">
            {q.options.map((opt, i) => {
              let style = 'bg-gray-800 border-gray-700 text-gray-300 hover:border-indigo-500 hover:bg-gray-700';
              if (selected !== null) {
                if (i === q.answer) style = 'bg-green-900/40 border-green-600 text-green-300';
                else if (i === selected && i !== q.answer) style = 'bg-red-900/40 border-red-600 text-red-300';
                else style = 'bg-gray-800 border-gray-700 text-gray-500 opacity-60';
              }
              return (
                <button key={i} onClick={() => handleSelect(i)}
                  className={`w-full text-left px-4 py-3 rounded-xl border text-sm transition-colors ${style}`}>
                  <span className="font-semibold mr-2">{String.fromCharCode(65 + i)}.</span>{opt}
                </button>
              );
            })}
          </div>

          {selected !== null && (
            <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }}
              className={`rounded-2xl border p-4 mb-4 ${selected === q.answer ? 'bg-green-900/30 border-green-600' : 'bg-red-900/30 border-red-600'}`}>
              <p className={`font-bold text-sm mb-1 ${selected === q.answer ? 'text-green-400' : 'text-red-400'}`}>
                {selected === q.answer ? '✓ Correct!' : '✗ Incorrect'}
              </p>
              <p className="text-gray-300 text-sm">{q.explanation}</p>
            </motion.div>
          )}

          {selected !== null && (
            <button onClick={handleNext} className="w-full bg-indigo-600 hover:bg-indigo-500 text-white font-semibold py-2 rounded-xl transition-colors">
              {current + 1 >= quizQuestions.length ? 'See Results' : 'Next Question →'}
            </button>
          )}
        </motion.div>
      </AnimatePresence>
    </ModuleLayout>
  );
}
