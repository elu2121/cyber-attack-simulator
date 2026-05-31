import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import ModuleLayout from '../components/ModuleLayout';
import { useProgress } from '../hooks/useProgress';

export default function DDoSVisualizer() {
  const [mode, setMode] = useState('idle'); // idle | normal | attack | defending | defended
  const [requestCount, setRequestCount] = useState(0);
  const [serverLoad, setServerLoad] = useState(0);
  const [responseTime, setResponseTime] = useState(12);
  const [activeDefence, setActiveDefence] = useState(null);
  const [packets, setPackets] = useState([]);
  const intervalRef = useRef(null);
  const { completeModule } = useProgress();

  function clearSim() {
    clearInterval(intervalRef.current);
    setRequestCount(0);
    setServerLoad(0);
    setResponseTime(12);
    setPackets([]);
    setActiveDefence(null);
  }

  function startNormal() {
    clearSim();
    setMode('normal');
    let count = 0;
    intervalRef.current = setInterval(() => {
      count += Math.floor(Math.random() * 3) + 1;
      setRequestCount(count);
      setServerLoad(Math.min(15 + Math.random() * 10, 25));
      setResponseTime(10 + Math.random() * 5);
      setPackets((p) => [...p.slice(-8), { id: Date.now(), x: Math.random() * 80 + 5, attack: false }]);
    }, 600);
  }

  function startAttack() {
    clearSim();
    setMode('attack');
    let count = 0;
    intervalRef.current = setInterval(() => {
      count += Math.floor(Math.random() * 500) + 200;
      setRequestCount(count);
      setServerLoad((l) => Math.min(l + 8 + Math.random() * 5, 100));
      setResponseTime((t) => Math.min(t + 50 + Math.random() * 30, 5000));
      setPackets((p) => [...p.slice(-20), ...Array.from({ length: 6 }, () => ({ id: Date.now() + Math.random(), x: Math.random() * 90 + 2, attack: true }))]);
    }, 400);
  }

  function activateDefence(defence) {
    setActiveDefence(defence);
    setMode('defending');
    clearInterval(intervalRef.current);
    let load = serverLoad;
    let rt = responseTime;
    intervalRef.current = setInterval(() => {
      load = Math.max(load - 12, 15);
      rt = Math.max(rt - 200, 15);
      setServerLoad(load);
      setResponseTime(rt);
      setPackets((p) => p.slice(Math.floor(p.length * 0.4)));
      if (load <= 20) {
        clearInterval(intervalRef.current);
        setMode('defended');
        completeModule('ddos');
      }
    }, 500);
  }

  useEffect(() => () => clearInterval(intervalRef.current), []);

  const loadColor = serverLoad > 80 ? 'bg-red-500' : serverLoad > 50 ? 'bg-yellow-500' : 'bg-green-500';

  return (
    <ModuleLayout title="DDoS Visualizer" icon="🌐">
      <div className="bg-gray-800 border border-gray-700 rounded-2xl p-5 mb-6">
        <h2 className="text-green-400 font-bold mb-2">Attack Overview</h2>
        <p className="text-gray-300 text-sm">A Distributed Denial of Service (DDoS) attack floods a server with traffic from thousands of compromised devices, making it unavailable to legitimate users. Modern defences include rate limiting, firewalls, and load balancers.</p>
      </div>

      {/* Controls */}
      <div className="flex flex-wrap gap-3 mb-6">
        <button onClick={startNormal} className="px-4 py-2 rounded-xl text-sm font-semibold bg-green-700 hover:bg-green-600 text-white transition-colors">▶ Normal Traffic</button>
        <button onClick={startAttack} className="px-4 py-2 rounded-xl text-sm font-semibold bg-red-700 hover:bg-red-600 text-white transition-colors">💥 Launch DDoS</button>
        <button onClick={clearSim} className="px-4 py-2 rounded-xl text-sm font-semibold bg-gray-700 hover:bg-gray-600 text-white transition-colors">⏹ Reset</button>
      </div>

      {/* Visualizer */}
      <div className="bg-gray-900 border border-gray-700 rounded-2xl p-5 mb-4 relative overflow-hidden" style={{ height: 180 }}>
        {/* Users label */}
        <div className="absolute left-4 top-1/2 -translate-y-1/2 text-center">
          <div className="text-2xl">👥</div>
          <p className="text-xs text-gray-400 mt-1">Users</p>
        </div>

        {/* Packets */}
        <AnimatePresence>
          {packets.map((pkt) => (
            <motion.div key={pkt.id}
              initial={{ left: '12%', top: `${pkt.x}%`, opacity: 1 }}
              animate={{ left: '78%', opacity: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.8, ease: 'linear' }}
              className={`absolute w-2 h-2 rounded-full ${pkt.attack ? 'bg-red-500' : 'bg-green-400'}`}
              style={{ top: `${pkt.x}%` }}
            />
          ))}
        </AnimatePresence>

        {/* Server */}
        <div className="absolute right-4 top-1/2 -translate-y-1/2 text-center">
          <motion.div animate={{ scale: mode === 'attack' ? [1, 1.05, 1] : 1 }} transition={{ repeat: Infinity, duration: 0.3 }} className="text-3xl">
            {mode === 'defended' ? '✅' : mode === 'attack' ? '🔥' : '🖥️'}
          </motion.div>
          <p className="text-xs text-gray-400 mt-1">Server</p>
        </div>

        {/* Arrow */}
        <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 text-gray-600 text-2xl">→</div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-3 mb-4">
        <div className="bg-gray-800 border border-gray-700 rounded-xl p-3 text-center">
          <p className="text-xs text-gray-400">Requests</p>
          <p className="text-lg font-bold text-white">{requestCount.toLocaleString()}</p>
        </div>
        <div className="bg-gray-800 border border-gray-700 rounded-xl p-3 text-center">
          <p className="text-xs text-gray-400">Server Load</p>
          <div className="h-2 bg-gray-700 rounded-full mt-1 overflow-hidden">
            <motion.div className={`h-2 rounded-full ${loadColor}`} animate={{ width: `${serverLoad}%` }} />
          </div>
          <p className={`text-sm font-bold mt-1 ${serverLoad > 80 ? 'text-red-400' : 'text-green-400'}`}>{Math.round(serverLoad)}%</p>
        </div>
        <div className="bg-gray-800 border border-gray-700 rounded-xl p-3 text-center">
          <p className="text-xs text-gray-400">Response Time</p>
          <p className={`text-lg font-bold ${responseTime > 500 ? 'text-red-400' : 'text-green-400'}`}>{Math.round(responseTime)}ms</p>
        </div>
      </div>

      {/* Defence buttons */}
      {mode === 'attack' && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="bg-gray-800 border border-yellow-700 rounded-2xl p-4">
          <p className="text-sm font-bold text-yellow-400 mb-3">🛡️ Activate Defence:</p>
          <div className="flex flex-wrap gap-2">
            {['Firewall', 'Rate Limiting', 'Load Balancer'].map((d) => (
              <button key={d} onClick={() => activateDefence(d)}
                className="px-4 py-2 rounded-xl text-sm font-semibold bg-yellow-700 hover:bg-yellow-600 text-white transition-colors">
                {d}
              </button>
            ))}
          </div>
        </motion.div>
      )}

      {mode === 'defended' && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="bg-green-900/30 border border-green-600 rounded-2xl p-4 text-center">
          <p className="text-green-400 font-bold">✅ {activeDefence} activated — Server recovered!</p>
          <p className="text-xs text-green-300 mt-1">Traffic normalised. The defence successfully mitigated the DDoS attack.</p>
        </motion.div>
      )}
    </ModuleLayout>
  );
}
