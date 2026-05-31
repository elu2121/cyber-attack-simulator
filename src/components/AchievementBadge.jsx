import { motion } from 'framer-motion';

export default function AchievementBadge({ badge }) {
  return (
    <motion.div
      whileHover={{ scale: badge.earned ? 1.05 : 1 }}
      className={`flex flex-col items-center gap-1 p-3 rounded-xl border text-center transition-colors ${
        badge.earned
          ? 'bg-green-900/40 border-green-600 text-green-300'
          : 'bg-gray-800 border-gray-700 text-gray-600 opacity-50'
      }`}
      title={badge.description}
    >
      <span className="text-2xl">{badge.earned ? badge.icon : '🔒'}</span>
      <span className="text-xs font-semibold leading-tight">{badge.label}</span>
    </motion.div>
  );
}
