import { motion } from 'framer-motion';

export default function ProgressTracker({ completed, total }) {
  const pct = Math.round((completed / total) * 100);
  return (
    <div className="bg-gray-800 border border-gray-700 rounded-2xl p-4">
      <div className="flex items-center justify-between mb-2">
        <span className="text-sm font-semibold text-gray-300">Progress</span>
        <span className="text-sm font-bold text-green-400">{completed} / {total} modules</span>
      </div>
      <div className="h-2 bg-gray-700 rounded-full overflow-hidden">
        <motion.div
          className="h-2 bg-green-500 rounded-full"
          initial={{ width: 0 }}
          animate={{ width: `${pct}%` }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
        />
      </div>
      <p className="text-xs text-gray-500 mt-1">{pct}% complete</p>
    </div>
  );
}
