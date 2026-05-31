import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import ModuleLayout from '../components/ModuleLayout';
import ResultPanel from '../components/ResultPanel';
import { phishingEmails } from '../data/phishingEmails';
import { useProgress } from '../hooks/useProgress';

export default function PhishingSimulator() {
  const [index, setIndex] = useState(0);
  const [selected, setSelected] = useState(null);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);
  const { completeModule } = useProgress();

  const email = phishingEmails[index];
  const isCorrect = selected !== null && selected === email.type;

  function handleSelect(choice) {
    if (selected) return;
    setSelected(choice);
    if (choice === email.type) setScore((s) => s + 1);
  }

  function handleNext() {
    if (index + 1 >= phishingEmails.length) {
      setFinished(true);
      completeModule('phishing');
    } else {
      setIndex((i) => i + 1);
      setSelected(null);
    }
  }

  function handleRestart() {
    setIndex(0);
    setSelected(null);
    setScore(0);
    setFinished(false);
  }

  return (
    <ModuleLayout title="Phishing Simulator" icon="🎣">
      {/* Overview */}
      <div className="bg-gray-800 border border-gray-700 rounded-2xl p-5 mb-6 space-y-2">
        <h2 className="text-green-400 font-bold">Attack Overview</h2>
        <p className="text-gray-300 text-sm">Phishing is a social engineering attack where criminals impersonate trusted organisations to steal credentials, financial data, or install malware. It accounts for over 80% of reported security incidents.</p>
        <div className="grid grid-cols-2 gap-3 mt-3">
          <div className="bg-gray-700 rounded-xl p-3"><p className="text-xs text-gray-400 mb-1">Real World Impact</p><p className="text-sm text-white">$17,700 lost per minute globally to phishing attacks</p></div>
          <div className="bg-gray-700 rounded-xl p-3"><p className="text-xs text-gray-400 mb-1">Defence</p><p className="text-sm text-white">Verify sender domain, never click unexpected links, use MFA</p></div>
        </div>
      </div>

      {finished ? (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="bg-gray-800 border border-green-600 rounded-2xl p-8 text-center">
          <div className="text-5xl mb-4">🎣</div>
          <h2 className="text-2xl font-bold text-white mb-2">Simulation Complete!</h2>
          <p className="text-gray-400 mb-4">You scored <span className="text-green-400 font-bold text-xl">{score}/{phishingEmails.length}</span></p>
          <p className="text-sm text-gray-400 mb-6">{score === phishingEmails.length ? '🏆 Perfect score! You\'re a Phishing Detective.' : score >= phishingEmails.length / 2 ? '👍 Good job! Keep practising to spot all phishing attempts.' : '📚 Keep learning — phishing emails can be very convincing.'}</p>
          <button onClick={handleRestart} className="bg-green-600 hover:bg-green-500 text-white font-semibold px-6 py-2 rounded-xl transition-colors">Try Again</button>
        </motion.div>
      ) : (
        <div>
          <div className="flex items-center justify-between mb-4">
            <span className="text-sm text-gray-400">Email {index + 1} of {phishingEmails.length}</span>
            <span className="text-sm font-bold text-green-400">Score: {score}</span>
          </div>

          <AnimatePresence mode="wait">
            <motion.div key={index} initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}
              className="bg-gray-800 border border-gray-700 rounded-2xl p-5 mb-4 font-mono text-sm">
              <div className="border-b border-gray-700 pb-3 mb-3 space-y-1">
                <p><span className="text-gray-500">From: </span><span className="text-yellow-300">{email.from}</span></p>
                <p><span className="text-gray-500">Subject: </span><span className="text-white">{email.subject}</span></p>
              </div>
              <pre className="text-gray-300 whitespace-pre-wrap text-xs leading-relaxed">{email.body}</pre>
            </motion.div>
          </AnimatePresence>

          <p className="text-sm text-gray-400 mb-3 text-center">Is this email legitimate or a phishing attempt?</p>
          <div className="flex gap-3 justify-center mb-4">
            <button onClick={() => handleSelect('legitimate')}
              className={`px-6 py-2 rounded-xl font-semibold text-sm transition-colors border ${selected === 'legitimate' ? 'bg-green-600 border-green-500 text-white' : 'bg-gray-700 border-gray-600 text-gray-300 hover:bg-gray-600'}`}>
              ✅ Legitimate
            </button>
            <button onClick={() => handleSelect('phishing')}
              className={`px-6 py-2 rounded-xl font-semibold text-sm transition-colors border ${selected === 'phishing' ? 'bg-red-600 border-red-500 text-white' : 'bg-gray-700 border-gray-600 text-gray-300 hover:bg-gray-600'}`}>
              🚨 Phishing
            </button>
          </div>

          {selected && (
            <>
              <ResultPanel
                correct={isCorrect}
                explanation={isCorrect ? `Correct! This is a ${email.type} email.` : `Incorrect. This was a ${email.type} email.`}
                indicators={email.type === 'phishing' ? email.indicators : []}
              />
              <button onClick={handleNext} className="mt-4 w-full bg-indigo-600 hover:bg-indigo-500 text-white font-semibold py-2 rounded-xl transition-colors">
                {index + 1 >= phishingEmails.length ? 'See Results' : 'Next Email →'}
              </button>
            </>
          )}
        </div>
      )}
    </ModuleLayout>
  );
}
