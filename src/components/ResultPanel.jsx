import { motion } from 'framer-motion';
import { FiCheckCircle, FiXCircle } from 'react-icons/fi';

export default function ResultPanel({ correct, explanation, indicators = [] }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className={`rounded-2xl border p-4 mt-4 ${
        correct
          ? 'bg-green-900/30 border-green-600'
          : 'bg-red-900/30 border-red-600'
      }`}
    >
      <div className="flex items-center gap-2 mb-2">
        {correct
          ? <FiCheckCircle className="text-green-400 text-xl" />
          : <FiXCircle className="text-red-400 text-xl" />}
        <span className={`font-bold ${correct ? 'text-green-400' : 'text-red-400'}`}>
          {correct ? 'Correct!' : 'Incorrect'}
        </span>
      </div>
      <p className="text-gray-300 text-sm leading-relaxed">{explanation}</p>
      {indicators.length > 0 && (
        <div className="mt-3">
          <p className="text-xs font-semibold text-yellow-400 mb-1">⚠️ Suspicious Indicators:</p>
          <ul className="space-y-1">
            {indicators.map((ind, i) => (
              <li key={i} className="text-xs text-yellow-300 flex items-start gap-1">
                <span className="mt-0.5">•</span> {ind}
              </li>
            ))}
          </ul>
        </div>
      )}
    </motion.div>
  );
}
