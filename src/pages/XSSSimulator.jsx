import { useState } from 'react';
import { motion } from 'framer-motion';
import ModuleLayout from '../components/ModuleLayout';
import { useProgress } from '../hooks/useProgress';

function escapeHtml(str) {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#x27;');
}

const EXAMPLES = [
  { label: 'Normal comment', value: 'Great article, thanks!' },
  { label: 'Script tag', value: '<script>alert("XSS")</script>' },
  { label: 'Image onerror', value: '<img src=x onerror=alert(1)>' },
  { label: 'Event handler', value: '<a href="#" onclick="stealCookies()">Click me</a>' },
];

export default function XSSSimulator() {
  const [input, setInput] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const { completeModule } = useProgress();

  const escaped = escapeHtml(input);
  const isAttack = /<[^>]+>/.test(input);

  function handleSubmit(e) {
    e.preventDefault();
    setSubmitted(true);
    if (isAttack) completeModule('xss');
  }

  return (
    <ModuleLayout title="XSS Simulator" icon="📜">
      <div className="bg-gray-800 border border-gray-700 rounded-2xl p-5 mb-6">
        <h2 className="text-green-400 font-bold mb-2">Attack Overview</h2>
        <p className="text-gray-300 text-sm">Cross-Site Scripting (XSS) injects malicious scripts into web pages viewed by other users. Attackers can steal session cookies, redirect users, or deface websites. This simulator shows what happens — without executing any real code.</p>
      </div>

      <div className="mb-4">
        <p className="text-xs text-gray-400 mb-2 font-semibold uppercase tracking-wide">Try an example:</p>
        <div className="flex flex-wrap gap-2">
          {EXAMPLES.map((ex, i) => (
            <button key={i} onClick={() => { setInput(ex.value); setSubmitted(false); }}
              className="text-xs px-3 py-1.5 rounded-lg font-medium border border-gray-600 bg-gray-700 text-gray-300 hover:bg-gray-600 transition-colors">
              {ex.label}
            </button>
          ))}
        </div>
      </div>

      <div className="bg-gray-800 border border-gray-700 rounded-2xl p-5 mb-4">
        <h3 className="text-white font-semibold mb-3">💬 Comment Box</h3>
        <form onSubmit={handleSubmit} className="space-y-3">
          <textarea
            value={input}
            onChange={(e) => { setInput(e.target.value); setSubmitted(false); }}
            rows={3}
            className="w-full bg-gray-700 border border-gray-600 rounded-lg px-3 py-2 text-white font-mono text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 resize-none"
            placeholder="Leave a comment…"
          />
          <button type="submit" className="bg-indigo-600 hover:bg-indigo-500 text-white font-semibold px-5 py-2 rounded-xl transition-colors text-sm">
            Submit Comment
          </button>
        </form>
      </div>

      {submitted && input && (
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="space-y-4">
          {/* Vulnerable site */}
          <div className="bg-red-900/20 border border-red-700 rounded-2xl p-4">
            <p className="text-xs font-bold text-red-400 mb-2">❌ On a VULNERABLE site — raw input rendered:</p>
            <div className="bg-gray-900 rounded-lg p-3 font-mono text-xs text-red-300 break-all">{input}</div>
            {isAttack && <p className="text-xs text-red-300 mt-2">⚠️ This script WOULD execute in the victim's browser, potentially stealing cookies or redirecting the page.</p>}
          </div>

          {/* Safe site */}
          <div className="bg-green-900/20 border border-green-700 rounded-2xl p-4">
            <p className="text-xs font-bold text-green-400 mb-2">✅ On a SECURE site — output encoded:</p>
            <div className="bg-gray-900 rounded-lg p-3 font-mono text-xs text-green-300 break-all">{escaped}</div>
            <p className="text-xs text-green-400 mt-2">HTML entities replace special characters. The browser displays the text safely — no script executes.</p>
          </div>

          {/* Raw vs escaped */}
          <div className="bg-gray-800 border border-gray-700 rounded-2xl p-4">
            <p className="text-xs font-bold text-gray-400 mb-3">Raw Input vs Escaped Output:</p>
            <div className="grid grid-cols-2 gap-3 text-xs font-mono">
              <div><p className="text-red-400 mb-1">Raw:</p><p className="text-gray-300 break-all">{input}</p></div>
              <div><p className="text-green-400 mb-1">Escaped:</p><p className="text-gray-300 break-all">{escaped}</p></div>
            </div>
          </div>

          <div className="bg-blue-900/20 border border-blue-700 rounded-2xl p-4">
            <p className="text-xs font-bold text-blue-400 mb-1">🛡️ Security Recommendation</p>
            <p className="text-xs text-blue-300">Always escape user input before rendering it in HTML. Use a Content Security Policy (CSP) header to restrict script sources. Never use innerHTML with untrusted data.</p>
          </div>
        </motion.div>
      )}
    </ModuleLayout>
  );
}
