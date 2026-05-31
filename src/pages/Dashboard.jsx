import { motion } from 'framer-motion';
import AttackCard from '../components/AttackCard';
import ProgressTracker from '../components/ProgressTracker';
import AchievementBadge from '../components/AchievementBadge';
import { useProgress } from '../hooks/useProgress';
import { useAchievements } from '../hooks/useAchievements';

const MODULES = [
  { id: 'phishing',   name: 'Phishing Simulator',       icon: '🎣', difficulty: 'Easy',   path: '/phishing',   description: 'Learn to identify phishing emails by spotting suspicious indicators in realistic examples.' },
  { id: 'sql',        name: 'SQL Injection Simulator',   icon: '💉', difficulty: 'Medium', path: '/sql',        description: 'See how SQL injection bypasses authentication and learn to prevent it with parameterized queries.' },
  { id: 'xss',        name: 'XSS Simulator',             icon: '📜', difficulty: 'Medium', path: '/xss',        description: 'Understand how cross-site scripting works and how output encoding stops malicious scripts.' },
  { id: 'password',   name: 'Password Strength Analyzer',icon: '🔐', difficulty: 'Easy',   path: '/password',   description: 'Analyse password strength, entropy, and estimated crack time with real-time feedback.' },
  { id: 'ddos',       name: 'DDoS Visualizer',           icon: '🌐', difficulty: 'Medium', path: '/ddos',       description: 'Watch a DDoS attack flood a server with traffic and see how defences restore normal operation.' },
  { id: 'ransomware', name: 'Ransomware Demo',           icon: '🦠', difficulty: 'Hard',   path: '/ransomware', description: 'Simulate a ransomware infection on a fake file system and learn how to defend against it.' },
  { id: 'quiz',       name: 'Security Quiz',             icon: '🧠', difficulty: 'Medium', path: '/quiz',       description: 'Test your cybersecurity knowledge with 20 questions across all attack categories.' },
  { id: 'encryption', name: 'Encryption & Decryption Lab', icon: '🔐', difficulty: 'Easy',   path: '/encryption', description: 'Encrypt and decrypt messages using AES-256, generate SHA-256 hashes, and create HMAC authentication codes.' },
];

export default function Dashboard() {
  const { progress } = useProgress();
  const achievements = useAchievements(progress.completedModules);
  const moduleCount = MODULES.filter((m) => m.id !== 'quiz').length;

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4 py-10">

        {/* Hero */}
        <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-10">
          <h1 className="text-4xl font-extrabold text-white mb-2">
            🛡️ Cyber Attack Simulator
          </h1>
          <p className="text-gray-400 text-base mb-4">
            Defense Learning Platform — Interactive Cybersecurity Education
          </p>
          <div className="inline-block bg-yellow-900/50 border border-yellow-600 text-yellow-300 text-xs font-semibold px-4 py-2 rounded-full">
            ⚠️ Educational Simulation Only — No real attacks are performed.
          </div>
        </motion.div>

        {/* Progress + Achievements */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-10">
          <div className="lg:col-span-1 space-y-4">
            <ProgressTracker completed={progress.completedModules.length} total={moduleCount} />

            {/* Stats */}
            <div className="bg-gray-800 border border-gray-700 rounded-2xl p-4 space-y-2">
              <p className="text-xs font-semibold text-gray-400 uppercase tracking-wide">Stats</p>
              <div className="flex justify-between text-sm">
                <span className="text-gray-400">Quiz attempts</span>
                <span className="text-white font-bold">{progress.quizAttempts}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-400">Quiz high score</span>
                <span className="text-green-400 font-bold">{progress.quizHighScore}%</span>
              </div>
            </div>
          </div>

          {/* Badges */}
          <div className="lg:col-span-2 bg-gray-800 border border-gray-700 rounded-2xl p-4">
            <p className="text-xs font-semibold text-gray-400 uppercase tracking-wide mb-3">Achievement Badges</p>
            <div className="grid grid-cols-4 sm:grid-cols-7 gap-2">
              {achievements.map((badge) => (
                <AchievementBadge key={badge.id} badge={badge} />
              ))}
            </div>
          </div>
        </div>

        {/* Module Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
          {MODULES.map((mod, i) => (
            <AttackCard
              key={mod.id}
              module={mod}
              completed={progress.completedModules.includes(mod.id)}
              index={i}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
