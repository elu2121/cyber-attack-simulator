import { useState } from 'react';
import { motion } from 'framer-motion';
import ModuleLayout from '../components/ModuleLayout';
import { useProgress } from '../hooks/useProgress';

function analyzePassword(pwd) {
  const len = pwd.length;
  const hasUpper = /[A-Z]/.test(pwd);
  const hasLower = /[a-z]/.test(pwd);
  const hasNumber = /[0-9]/.test(pwd);
  const hasSymbol = /[^A-Za-z0-9]/.test(pwd);

  let charsetSize = 0;
  if (hasLower) charsetSize += 26;
  if (hasUpper) charsetSize += 26;
  if (hasNumber) charsetSize += 10;
  if (hasSymbol) charsetSize += 32;
  if (charsetSize === 0) charsetSize = 26;

  const entropy = len * Math.log2(charsetSize);

  // Crack time at 1 billion guesses/sec
  const combinations = Math.pow(charsetSize, len);
  const seconds = combinations / 2 / 1e9;

  function formatTime(s) {
    if (s < 1) return 'Instantly';
    if (s < 60) return `${Math.round(s)} seconds`;
    if (s < 3600) return `${Math.round(s / 60)} minutes`;
    if (s < 86400) return `${Math.round(s / 3600)} hours`;
    if (s < 31536000) return `${Math.round(s / 86400)} days`;
    if (s < 3.15e9) return `${Math.round(s / 31536000)} years`;
    return 'Centuries';
  }

  let score = 0;
  if (len >= 8) score++;
  if (len >= 12) score++;
  if (len >= 16) score++;
  if (hasUpper) score++;
  if (hasLower) score++;
  if (hasNumber) score++;
  if (hasSymbol) score++;

  const levels = ['Very Weak', 'Weak', 'Weak', 'Medium', 'Medium', 'Strong', 'Strong', 'Very Strong'];
  const colors = ['red', 'red', 'red', 'yellow', 'yellow', 'green', 'green', 'emerald'];
  const strength = levels[Math.min(score, 7)];
  const color = colors[Math.min(score, 7)];
  const pct = Math.round((score / 7) * 100);

  const recommendations = [];
  if (len < 12) recommendations.push('Use at least 12 characters');
  if (!hasUpper) recommendations.push('Add uppercase letters (A-Z)');
  if (!hasLower) recommendations.push('Add lowercase letters (a-z)');
  if (!hasNumber) recommendations.push('Add numbers (0-9)');
  if (!hasSymbol) recommendations.push('Add symbols (!@#$%^&*)');
  if (len < 16) recommendations.push('Consider using a passphrase (16+ characters)');

  return { len, hasUpper, hasLower, hasNumber, hasSymbol, entropy: Math.round(entropy), crackTime: formatTime(seconds), strength, color, pct, score, recommendations };
}

const colorMap = {
  red: { bar: 'bg-red-500', text: 'text-red-400', border: 'border-red-700' },
  yellow: { bar: 'bg-yellow-500', text: 'text-yellow-400', border: 'border-yellow-700' },
  green: { bar: 'bg-green-500', text: 'text-green-400', border: 'border-green-700' },
  emerald: { bar: 'bg-emerald-400', text: 'text-emerald-400', border: 'border-emerald-600' },
};

export default function PasswordAnalyzer() {
  const [password, setPassword] = useState('');
  const [show, setShow] = useState(false);
  const { completeModule } = useProgress();

  const analysis = password ? analyzePassword(password) : null;
  if (analysis?.score >= 5) completeModule('password');

  const c = analysis ? colorMap[analysis.color] : null;

  const checks = analysis ? [
    { label: 'Length ≥ 8', pass: analysis.len >= 8 },
    { label: 'Length ≥ 12', pass: analysis.len >= 12 },
    { label: 'Uppercase', pass: analysis.hasUpper },
    { label: 'Lowercase', pass: analysis.hasLower },
    { label: 'Numbers', pass: analysis.hasNumber },
    { label: 'Symbols', pass: analysis.hasSymbol },
  ] : [];

  return (
    <ModuleLayout title="Password Strength Analyzer" icon="🔐">
      <div className="bg-gray-800 border border-gray-700 rounded-2xl p-5 mb-6">
        <h2 className="text-green-400 font-bold mb-2">Attack Overview</h2>
        <p className="text-gray-300 text-sm">Weak passwords are cracked using brute force, dictionary attacks, or rainbow tables. Entropy measures how unpredictable a password is — higher entropy means more combinations an attacker must try.</p>
      </div>

      <div className="bg-gray-800 border border-gray-700 rounded-2xl p-5 mb-4">
        <label className="text-sm text-gray-400 block mb-2">Enter a password to analyse:</label>
        <div className="relative">
          <input
            type={show ? 'text' : 'password'}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full bg-gray-700 border border-gray-600 rounded-xl px-4 py-3 text-white font-mono text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 pr-12"
            placeholder="Type any password…"
          />
          <button onClick={() => setShow((v) => !v)} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-white text-sm">
            {show ? '🙈' : '👁️'}
          </button>
        </div>
      </div>

      {analysis && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-4">
          {/* Strength meter */}
          <div className={`bg-gray-800 border ${c.border} rounded-2xl p-5`}>
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-semibold text-gray-300">Strength</span>
              <span className={`text-sm font-bold ${c.text}`}>{analysis.strength}</span>
            </div>
            <div className="h-3 bg-gray-700 rounded-full overflow-hidden mb-4">
              <motion.div className={`h-3 rounded-full ${c.bar}`} initial={{ width: 0 }} animate={{ width: `${analysis.pct}%` }} transition={{ duration: 0.5 }} />
            </div>
            <div className="grid grid-cols-3 gap-3 text-center">
              <div className="bg-gray-700 rounded-xl p-3">
                <p className="text-xs text-gray-400">Entropy</p>
                <p className={`text-lg font-bold ${c.text}`}>{analysis.entropy} bits</p>
              </div>
              <div className="bg-gray-700 rounded-xl p-3">
                <p className="text-xs text-gray-400">Length</p>
                <p className={`text-lg font-bold ${c.text}`}>{analysis.len} chars</p>
              </div>
              <div className="bg-gray-700 rounded-xl p-3">
                <p className="text-xs text-gray-400">Crack Time</p>
                <p className={`text-sm font-bold ${c.text}`}>{analysis.crackTime}</p>
              </div>
            </div>
          </div>

          {/* Checks */}
          <div className="bg-gray-800 border border-gray-700 rounded-2xl p-4">
            <p className="text-xs font-semibold text-gray-400 mb-3 uppercase tracking-wide">Criteria</p>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
              {checks.map((ch, i) => (
                <div key={i} className={`flex items-center gap-2 text-xs rounded-lg px-3 py-2 ${ch.pass ? 'bg-green-900/30 text-green-400' : 'bg-gray-700 text-gray-500'}`}>
                  <span>{ch.pass ? '✓' : '✗'}</span> {ch.label}
                </div>
              ))}
            </div>
          </div>

          {/* Recommendations */}
          {analysis.recommendations.length > 0 && (
            <div className="bg-yellow-900/20 border border-yellow-700 rounded-2xl p-4">
              <p className="text-xs font-bold text-yellow-400 mb-2">💡 Recommendations</p>
              <ul className="space-y-1">
                {analysis.recommendations.map((r, i) => (
                  <li key={i} className="text-xs text-yellow-300 flex items-start gap-1"><span>•</span>{r}</li>
                ))}
              </ul>
            </div>
          )}
        </motion.div>
      )}
    </ModuleLayout>
  );
}
