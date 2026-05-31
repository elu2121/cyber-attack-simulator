import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import ModuleLayout from '../components/ModuleLayout';
import { useProgress } from '../hooks/useProgress';

const FILES = [
  { name: 'report.docx', icon: '📄', size: '245 KB' },
  { name: 'notes.pdf', icon: '📋', size: '89 KB' },
  { name: 'photo.jpg', icon: '🖼️', size: '3.2 MB' },
  { name: 'database.sql', icon: '🗄️', size: '12 MB' },
  { name: 'budget.xlsx', icon: '📊', size: '156 KB' },
  { name: 'backup.zip', icon: '📦', size: '890 MB' },
];

const TIMELINE = [
  { time: '00:00', event: 'Malicious email attachment opened', type: 'danger' },
  { time: '00:01', event: 'Ransomware payload executed', type: 'danger' },
  { time: '00:02', event: 'Scanning file system…', type: 'warning' },
  { time: '00:03', event: 'Encryption key generated (AES-256)', type: 'warning' },
  { time: '00:04', event: 'Encrypting files…', type: 'danger' },
  { time: '00:08', event: 'All files encrypted', type: 'danger' },
  { time: '00:09', event: 'Ransom note displayed', type: 'danger' },
];

export default function RansomwareDemo() {
  const [stage, setStage] = useState('idle'); // idle | encrypting | encrypted
  const [encryptedCount, setEncryptedCount] = useState(0);
  const [timelineStep, setTimelineStep] = useState(0);
  const { completeModule } = useProgress();

  function startSimulation() {
    setStage('encrypting');
    setEncryptedCount(0);
    setTimelineStep(0);

    let step = 0;
    const timelineInterval = setInterval(() => {
      step++;
      setTimelineStep(step);
      if (step >= TIMELINE.length) clearInterval(timelineInterval);
    }, 800);

    let count = 0;
    const encryptInterval = setInterval(() => {
      count++;
      setEncryptedCount(count);
      if (count >= FILES.length) {
        clearInterval(encryptInterval);
        setStage('encrypted');
        completeModule('ransomware');
      }
    }, 600);
  }

  function reset() {
    setStage('idle');
    setEncryptedCount(0);
    setTimelineStep(0);
  }

  return (
    <ModuleLayout title="Ransomware Demo" icon="🦠">
      <div className="bg-gray-800 border border-gray-700 rounded-2xl p-5 mb-6">
        <h2 className="text-green-400 font-bold mb-2">Attack Overview</h2>
        <p className="text-gray-300 text-sm">Ransomware encrypts victim files and demands payment for the decryption key. It typically spreads via phishing emails, malicious downloads, or unpatched vulnerabilities. This is a simulation — no real files are accessed or encrypted.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
        {/* File system */}
        <div className="bg-gray-800 border border-gray-700 rounded-2xl p-4">
          <p className="text-xs font-semibold text-gray-400 mb-3 uppercase tracking-wide">📁 File System</p>
          <div className="space-y-2">
            {FILES.map((file, i) => {
              const isEncrypted = stage === 'encrypted' || (stage === 'encrypting' && i < encryptedCount);
              return (
                <motion.div key={file.name} animate={{ backgroundColor: isEncrypted ? 'rgba(239,68,68,0.15)' : 'rgba(55,65,81,1)' }}
                  className="flex items-center justify-between rounded-lg px-3 py-2 border border-gray-700">
                  <div className="flex items-center gap-2">
                    <span>{isEncrypted ? '🔒' : file.icon}</span>
                    <span className={`text-xs font-mono ${isEncrypted ? 'text-red-400' : 'text-gray-300'}`}>
                      {isEncrypted ? `${file.name}.locked` : file.name}
                    </span>
                  </div>
                  <span className="text-xs text-gray-500">{file.size}</span>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Timeline */}
        <div className="bg-gray-800 border border-gray-700 rounded-2xl p-4">
          <p className="text-xs font-semibold text-gray-400 mb-3 uppercase tracking-wide">⏱️ Infection Timeline</p>
          <div className="space-y-2">
            {TIMELINE.map((item, i) => (
              <AnimatePresence key={i}>
                {i < timelineStep && (
                  <motion.div initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }}
                    className={`flex items-start gap-2 text-xs rounded-lg px-3 py-2 ${item.type === 'danger' ? 'bg-red-900/30 text-red-300' : 'bg-yellow-900/30 text-yellow-300'}`}>
                    <span className="font-mono text-gray-500 shrink-0">{item.time}</span>
                    <span>{item.event}</span>
                  </motion.div>
                )}
              </AnimatePresence>
            ))}
          </div>
        </div>
      </div>

      {/* Controls */}
      <div className="flex gap-3 mb-6">
        {stage === 'idle' && (
          <button onClick={startSimulation} className="px-5 py-2 rounded-xl text-sm font-semibold bg-red-700 hover:bg-red-600 text-white transition-colors">
            💥 Start Simulation
          </button>
        )}
        {stage !== 'idle' && (
          <button onClick={reset} className="px-5 py-2 rounded-xl text-sm font-semibold bg-gray-700 hover:bg-gray-600 text-white transition-colors">
            ↩ Reset
          </button>
        )}
      </div>

      {/* Ransom note */}
      {stage === 'encrypted' && (
        <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }}
          className="bg-black border-2 border-red-600 rounded-2xl p-5 mb-6 font-mono">
          <p className="text-red-500 font-bold text-lg mb-3">⚠️ YOUR FILES HAVE BEEN ENCRYPTED ⚠️</p>
          <p className="text-gray-300 text-sm mb-3">All your important files have been encrypted with AES-256 military-grade encryption.</p>
          <p className="text-gray-300 text-sm mb-3">To recover your files, you must pay <span className="text-yellow-400 font-bold">0.5 BTC</span> within 72 hours.</p>
          <p className="text-gray-500 text-xs">⚠️ THIS IS A SIMULATION — No real files were affected.</p>
        </motion.div>
      )}

      {/* Defence recommendations */}
      <div className="bg-green-900/20 border border-green-700 rounded-2xl p-5">
        <p className="text-green-400 font-bold mb-3">🛡️ Defence Recommendations</p>
        <div className="grid grid-cols-2 gap-3">
          {[
            { icon: '💾', title: 'Regular Backups', desc: 'Keep offline backups — ransomware cannot encrypt what it cannot reach' },
            { icon: '🦠', title: 'Antivirus / EDR', desc: 'Modern endpoint detection can identify ransomware behaviour before encryption' },
            { icon: '🔄', title: 'Keep Systems Updated', desc: 'Patch vulnerabilities that ransomware exploits to gain initial access' },
            { icon: '🎓', title: 'Employee Awareness', desc: 'Train staff to recognise phishing emails — the most common delivery method' },
          ].map((item, i) => (
            <div key={i} className="bg-gray-800 rounded-xl p-3">
              <p className="text-sm font-semibold text-white mb-1">{item.icon} {item.title}</p>
              <p className="text-xs text-gray-400">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </ModuleLayout>
  );
}
