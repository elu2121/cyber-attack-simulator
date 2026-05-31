import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FiCheckCircle, FiLock } from 'react-icons/fi';

const difficultyColors = {
  Easy:   'bg-green-900 text-green-300',
  Medium: 'bg-yellow-900 text-yellow-300',
  Hard:   'bg-red-900 text-red-300',
};

export default function AttackCard({ module, completed, index }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.08 }}
      className="relative bg-gray-800 border border-gray-700 rounded-2xl p-5 flex flex-col hover:border-green-500 transition-colors group"
    >
      {completed && (
        <div className="absolute top-3 right-3 text-green-400">
          <FiCheckCircle className="text-xl" />
        </div>
      )}

      <div className="text-3xl mb-3">{module.icon}</div>

      <div className="flex items-center gap-2 mb-2">
        <h3 className="text-white font-bold text-base">{module.name}</h3>
      </div>

      <span className={`text-xs font-semibold px-2 py-0.5 rounded-full w-fit mb-3 ${difficultyColors[module.difficulty]}`}>
        {module.difficulty}
      </span>

      <p className="text-gray-400 text-sm flex-1 leading-relaxed">{module.description}</p>

      <Link
        to={module.path}
        className="mt-4 block text-center text-sm font-semibold py-2 rounded-xl bg-green-600 hover:bg-green-500 text-white transition-colors group-hover:shadow-lg group-hover:shadow-green-900"
      >
        {completed ? '↩ Revisit' : '▶ Launch'}
      </Link>
    </motion.div>
  );
}
