import { useState } from 'react';
import { motion } from 'framer-motion';
import ModuleLayout from '../components/ModuleLayout';
import { useProgress } from '../hooks/useProgress';

const PAYLOADS = [
  { label: "Normal login", username: "admin", password: "password123", isAttack: false },
  { label: "SQL Injection", username: "' OR '1'='1", password: "anything", isAttack: true },
  { label: "Comment injection", username: "admin'--", password: "ignored", isAttack: true },
  { label: "UNION attack", username: "' UNION SELECT * FROM users--", password: "", isAttack: true },
];

function buildQuery(username, password) {
  return `SELECT * FROM users\nWHERE username='${username}'\nAND password='${password}'`;
}

function buildSafeQuery() {
  return `SELECT * FROM users\nWHERE username = ?\nAND password = ?`;
}

function simulateResult(username, password) {
  const u = username.toLowerCase();
  if (u.includes("' or") || u.includes("'--") || u.includes("union")) {
    return { success: true, attack: true, message: '⚠️ ATTACK SUCCESSFUL — Authentication bypassed! All user records returned.' };
  }
  if (username === 'admin' && password === 'password123') {
    return { success: true, attack: false, message: '✅ Login successful — Welcome, admin!' };
  }
  return { success: false, attack: false, message: '❌ Login failed — Invalid credentials.' };
}

export default function SQLInjectionSimulator() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [result, setResult] = useState(null);
  const { completeModule } = useProgress();

  function handleSubmit(e) {
    e.preventDefault();
    const res = simulateResult(username, password);
    setResult(res);
    if (res.attack) completeModule('sql');
  }

  function loadPreset(preset) {
    setUsername(preset.username);
    setPassword(preset.password);
    setResult(null);
  }

  return (
    <ModuleLayout title="SQL Injection Simulator" icon="💉">
      <div className="bg-gray-800 border border-gray-700 rounded-2xl p-5 mb-6">
        <h2 className="text-green-400 font-bold mb-2">Attack Overview</h2>
        <p className="text-gray-300 text-sm">SQL injection inserts malicious SQL code into input fields, manipulating database queries. It can bypass authentication, extract data, or destroy databases. It's been the #1 web vulnerability for over a decade.</p>
      </div>

      {/* Preset buttons */}
      <div className="mb-4">
        <p className="text-xs text-gray-400 mb-2 font-semibold uppercase tracking-wide">Try a preset:</p>
        <div className="flex flex-wrap gap-2">
          {PAYLOADS.map((p, i) => (
            <button key={i} onClick={() => loadPreset(p)}
              className={`text-xs px-3 py-1.5 rounded-lg font-medium transition-colors border ${p.isAttack ? 'border-red-700 bg-red-900/30 text-red-300 hover:bg-red-900/60' : 'border-green-700 bg-green-900/30 text-green-300 hover:bg-green-900/60'}`}>
              {p.label}
            </button>
          ))}
        </div>
      </div>

      {/* Login form */}
      <div className="bg-gray-800 border border-gray-700 rounded-2xl p-5 mb-4">
        <h3 className="text-white font-semibold mb-4">🔐 Login Form (Vulnerable)</h3>
        <form onSubmit={handleSubmit} className="space-y-3">
          <div>
            <label className="text-xs text-gray-400 block mb-1">Username</label>
            <input value={username} onChange={(e) => setUsername(e.target.value)}
              className="w-full bg-gray-700 border border-gray-600 rounded-lg px-3 py-2 text-white font-mono text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
              placeholder="Enter username" />
          </div>
          <div>
            <label className="text-xs text-gray-400 block mb-1">Password</label>
            <input value={password} onChange={(e) => setPassword(e.target.value)}
              className="w-full bg-gray-700 border border-gray-600 rounded-lg px-3 py-2 text-white font-mono text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
              placeholder="Enter password" />
          </div>
          <button type="submit" className="w-full bg-indigo-600 hover:bg-indigo-500 text-white font-semibold py-2 rounded-xl transition-colors">
            Login
          </button>
        </form>
      </div>

      {/* Generated SQL */}
      {username && (
        <div className="bg-gray-900 border border-gray-700 rounded-2xl p-4 mb-4">
          <p className="text-xs text-gray-400 mb-2 font-semibold">Generated SQL Query:</p>
          <pre className="text-green-300 font-mono text-xs whitespace-pre-wrap">{buildQuery(username, password)}</pre>
        </div>
      )}

      {/* Result */}
      {result && (
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
          className={`rounded-2xl border p-4 mb-4 ${result.attack ? 'bg-red-900/30 border-red-600' : result.success ? 'bg-green-900/30 border-green-600' : 'bg-gray-800 border-gray-600'}`}>
          <p className={`font-bold text-sm ${result.attack ? 'text-red-400' : result.success ? 'text-green-400' : 'text-gray-400'}`}>{result.message}</p>
          {result.attack && <p className="text-xs text-red-300 mt-2">The injected SQL changed the query logic, bypassing the password check entirely.</p>}
        </motion.div>
      )}

      {/* Code comparison */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="bg-red-900/20 border border-red-700 rounded-2xl p-4">
          <p className="text-xs font-bold text-red-400 mb-2">❌ Vulnerable Code</p>
          <pre className="text-red-300 font-mono text-xs whitespace-pre-wrap">{`"SELECT * FROM users WHERE\nusername='" + user + "'\nAND password='" + pass + "'"`}</pre>
        </div>
        <div className="bg-green-900/20 border border-green-700 rounded-2xl p-4">
          <p className="text-xs font-bold text-green-400 mb-2">✅ Safe Code (Parameterized)</p>
          <pre className="text-green-300 font-mono text-xs whitespace-pre-wrap">{buildSafeQuery()}</pre>
          <p className="text-xs text-green-400 mt-2">User input is treated as data, never as SQL code.</p>
        </div>
      </div>
    </ModuleLayout>
  );
}
