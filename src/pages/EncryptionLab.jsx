import { useState } from 'react';
import { motion } from 'framer-motion';
import ModuleLayout from '../components/ModuleLayout';
import { useProgress } from '../hooks/useProgress';

// ─── Helpers ─────────────────────────────────────────────────────────────────

const encode = (str) => new TextEncoder().encode(str);

function hexFromBuffer(buf) {
  return Array.from(new Uint8Array(buf))
    .map((b) => b.toString(16).padStart(2, '0'))
    .join('');
}

async function computeSha256(text) {
  const buf = await crypto.subtle.digest('SHA-256', encode(text));
  return hexFromBuffer(buf);
}

async function computeHmac(text, keyStr) {
  if (!keyStr) return '';
  const cryptoKey = await crypto.subtle.importKey(
    'raw', encode(keyStr), { name: 'HMAC', hash: 'SHA-256' }, false, ['sign']
  );
  const buf = await crypto.subtle.sign('HMAC', cryptoKey, encode(text));
  return hexFromBuffer(buf);
}

async function aesEncrypt(text, keyStr) {
  if (!keyStr || !text) return '';
  const keyMaterial = await crypto.subtle.importKey('raw', encode(keyStr), 'PBKDF2', false, ['deriveKey']);
  const salt = crypto.getRandomValues(new Uint8Array(16));
  const iv = crypto.getRandomValues(new Uint8Array(12));
  const aesKey = await crypto.subtle.deriveKey(
    { name: 'PBKDF2', salt, iterations: 100000, hash: 'SHA-256' },
    keyMaterial, { name: 'AES-GCM', length: 256 }, false, ['encrypt']
  );
  const cipherBuf = await crypto.subtle.encrypt({ name: 'AES-GCM', iv }, aesKey, encode(text));
  const packed = new Uint8Array(16 + 12 + cipherBuf.byteLength);
  packed.set(salt, 0);
  packed.set(iv, 16);
  packed.set(new Uint8Array(cipherBuf), 28);
  return btoa(String.fromCharCode(...packed));
}

async function aesDecrypt(b64, keyStr) {
  if (!b64 || !keyStr) return { result: '', error: null };
  try {
    const packed = Uint8Array.from(atob(b64), (c) => c.charCodeAt(0));
    const salt = packed.slice(0, 16);
    const iv = packed.slice(16, 28);
    const data = packed.slice(28);
    const keyMaterial = await crypto.subtle.importKey('raw', encode(keyStr), 'PBKDF2', false, ['deriveKey']);
    const aesKey = await crypto.subtle.deriveKey(
      { name: 'PBKDF2', salt, iterations: 100000, hash: 'SHA-256' },
      keyMaterial, { name: 'AES-GCM', length: 256 }, false, ['decrypt']
    );
    const plainBuf = await crypto.subtle.decrypt({ name: 'AES-GCM', iv }, aesKey, data);
    return { result: new TextDecoder().decode(plainBuf), error: null };
  } catch {
    return { result: '', error: '❌ Decryption failed — wrong key or corrupted ciphertext' };
  }
}

// ─── Copy button ─────────────────────────────────────────────────────────────

function CopyBtn({ text }) {
  const [copied, setCopied] = useState(false);
  async function copy() {
    if (!text) return;
    await navigator.clipboard.writeText(text).catch(() => {});
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }
  return (
    <button onClick={copy} disabled={!text}
      className="text-xs px-2 py-0.5 rounded text-gray-400 hover:text-green-400 disabled:opacity-30 transition-colors">
      {copied ? '✓ Copied' : '⎘ Copy'}
    </button>
  );
}

// ─── Output box ──────────────────────────────────────────────────────────────

function OutputBox({ label, value, error, color = 'green' }) {
  const colors = {
    green:  { border: 'border-green-700',  label: 'text-green-400' },
    blue:   { border: 'border-blue-700',   label: 'text-blue-400' },
    purple: { border: 'border-purple-700', label: 'text-purple-400' },
    red:    { border: 'border-red-700',    label: 'text-red-400' },
  };
  const c = colors[color];
  return (
    <div className={`bg-gray-900 border ${c.border} rounded-xl p-3`}>
      <div className="flex items-center justify-between mb-1">
        <p className={`text-xs font-semibold ${c.label}`}>{label}</p>
        <CopyBtn text={value} />
      </div>
      <div className="font-mono text-xs break-all text-gray-300 min-h-[2.5rem]">
        {error
          ? <span className="text-red-400">{error}</span>
          : value
          ? value
          : <span className="text-gray-600 italic">Output will appear here…</span>}
      </div>
    </div>
  );
}

// ─── Tabs ─────────────────────────────────────────────────────────────────────

const TABS = [
  { id: 'aes',  label: 'AES-256',      icon: '🔒', color: 'blue' },
  { id: 'sha',  label: 'SHA-256',      icon: '#',  color: 'green' },
  { id: 'hmac', label: 'HMAC-SHA256',  icon: '🔑', color: 'purple' },
];

// ─── Main component ───────────────────────────────────────────────────────────

export default function EncryptionLab() {
  const [tab, setTab] = useState('aes');
  const [message, setMessage] = useState('');
  const [secretKey, setSecretKey] = useState('');
  const [showKey, setShowKey] = useState(false);
  const [loading, setLoading] = useState(false);

  // AES state
  const [aesMode, setAesMode] = useState('encrypt'); // encrypt | decrypt
  const [aesInput, setAesInput] = useState('');      // ciphertext for decrypt mode
  const [aesOutput, setAesOutput] = useState('');
  const [aesError, setAesError] = useState(null);

  // SHA state
  const [shaOutput, setShaOutput] = useState('');

  // HMAC state
  const [hmacOutput, setHmacOutput] = useState('');

  const { completeModule } = useProgress();

  async function handleRun() {
    setLoading(true);
    setAesError(null);

    if (tab === 'aes') {
      if (aesMode === 'encrypt') {
        const cipher = await aesEncrypt(message, secretKey);
        setAesOutput(cipher);
        if (cipher) completeModule('encryption');
      } else {
        const { result, error } = await aesDecrypt(aesInput, secretKey);
        setAesOutput(result);
        setAesError(error);
        if (result) completeModule('encryption');
      }
    } else if (tab === 'sha') {
      const hash = message ? await computeSha256(message) : '';
      setShaOutput(hash);
      if (hash) completeModule('encryption');
    } else if (tab === 'hmac') {
      const mac = await computeHmac(message, secretKey);
      setHmacOutput(mac);
      if (mac) completeModule('encryption');
    }

    setLoading(false);
  }

  function handleClear() {
    setMessage('');
    setSecretKey('');
    setAesInput('');
    setAesOutput('');
    setAesError(null);
    setShaOutput('');
    setHmacOutput('');
  }

  const tabColors = { aes: 'blue', sha: 'green', hmac: 'purple' };
  const activeColor = tabColors[tab];
  const tabActive = {
    blue:   'bg-blue-600 text-white border-blue-600',
    green:  'bg-green-600 text-white border-green-600',
    purple: 'bg-purple-600 text-white border-purple-600',
  };
  const tabInactive = 'bg-gray-800 text-gray-400 border-gray-700 hover:bg-gray-700';

  return (
    <ModuleLayout title="Encryption & Decryption Lab" icon="🔐">

      {/* Overview */}
      <div className="bg-gray-800 border border-gray-700 rounded-2xl p-5 mb-6">
        <h2 className="text-green-400 font-bold mb-2">About This Lab</h2>
        <p className="text-gray-300 text-sm mb-3">
          Explore three fundamental cryptographic operations used in every secure system today.
          All operations run entirely in your browser using the native Web Crypto API — no data is sent anywhere.
        </p>
        <div className="grid grid-cols-3 gap-3 text-xs">
          <div className="bg-blue-900/30 border border-blue-700 rounded-xl p-3">
            <p className="text-blue-400 font-bold mb-1">🔒 AES-256</p>
            <p className="text-gray-400">Symmetric encryption — reversible with the correct key</p>
          </div>
          <div className="bg-green-900/30 border border-green-700 rounded-xl p-3">
            <p className="text-green-400 font-bold mb-1"># SHA-256</p>
            <p className="text-gray-400">One-way hash — produces a fixed 64-char fingerprint</p>
          </div>
          <div className="bg-purple-900/30 border border-purple-700 rounded-xl p-3">
            <p className="text-purple-400 font-bold mb-1">🔑 HMAC</p>
            <p className="text-gray-400">Keyed hash — proves both integrity and authenticity</p>
          </div>
        </div>
      </div>

      {/* Algorithm tabs */}
      <div className="flex gap-2 mb-5">
        {TABS.map((t) => (
          <button key={t.id} onClick={() => { setTab(t.id); setAesError(null); }}
            className={`flex items-center gap-1.5 px-4 py-2 rounded-xl text-sm font-semibold border transition-colors ${tab === t.id ? tabActive[t.color] : tabInactive}`}>
            <span>{t.icon}</span> {t.label}
          </button>
        ))}
      </div>

      {/* AES mode toggle */}
      {tab === 'aes' && (
        <div className="flex gap-2 mb-4">
          <button onClick={() => { setAesMode('encrypt'); setAesError(null); setAesOutput(''); }}
            className={`px-4 py-1.5 rounded-xl text-xs font-semibold border transition-colors ${aesMode === 'encrypt' ? 'bg-blue-600 text-white border-blue-600' : 'bg-gray-800 text-gray-400 border-gray-700 hover:bg-gray-700'}`}>
            🔒 Encrypt
          </button>
          <button onClick={() => { setAesMode('decrypt'); setAesError(null); setAesOutput(''); }}
            className={`px-4 py-1.5 rounded-xl text-xs font-semibold border transition-colors ${aesMode === 'decrypt' ? 'bg-blue-600 text-white border-blue-600' : 'bg-gray-800 text-gray-400 border-gray-700 hover:bg-gray-700'}`}>
            🔓 Decrypt
          </button>
        </div>
      )}

      {/* Input panel */}
      <div className="bg-gray-800 border border-gray-700 rounded-2xl p-5 mb-4 space-y-4">

        {/* Message input — shown for encrypt + sha + hmac */}
        {!(tab === 'aes' && aesMode === 'decrypt') && (
          <div>
            <div className="flex items-center justify-between mb-1">
              <label className="text-xs text-gray-400 font-semibold">
                {tab === 'sha' ? 'Message to Hash' : tab === 'hmac' ? 'Message' : 'Plaintext Message'}
              </label>
              <span className="text-xs text-gray-600">{message.length} chars</span>
            </div>
            <textarea
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              rows={3}
              className="w-full bg-gray-700 border border-gray-600 rounded-xl px-3 py-2 text-white text-sm font-mono focus:outline-none focus:ring-2 focus:ring-indigo-500 resize-none"
              placeholder="Type your message here…"
            />
          </div>
        )}

        {/* Ciphertext input — decrypt mode only */}
        {tab === 'aes' && aesMode === 'decrypt' && (
          <div>
            <label className="text-xs text-gray-400 font-semibold block mb-1">Ciphertext (Base64)</label>
            <textarea
              value={aesInput}
              onChange={(e) => setAesInput(e.target.value)}
              rows={3}
              className="w-full bg-gray-700 border border-gray-600 rounded-xl px-3 py-2 text-white text-sm font-mono focus:outline-none focus:ring-2 focus:ring-indigo-500 resize-none"
              placeholder="Paste Base64 ciphertext here…"
            />
          </div>
        )}

        {/* Secret key — AES and HMAC only */}
        {tab !== 'sha' && (
          <div>
            <label className="text-xs text-gray-400 font-semibold block mb-1">Secret Key</label>
            <div className="relative">
              <input
                type={showKey ? 'text' : 'password'}
                value={secretKey}
                onChange={(e) => setSecretKey(e.target.value)}
                className="w-full bg-gray-700 border border-gray-600 rounded-xl px-3 py-2 pr-10 text-white text-sm font-mono focus:outline-none focus:ring-2 focus:ring-indigo-500"
                placeholder="Enter secret key…"
              />
              <button onClick={() => setShowKey((v) => !v)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-white text-sm">
                {showKey ? '🙈' : '👁️'}
              </button>
            </div>
          </div>
        )}

        {/* Action buttons */}
        <div className="flex gap-3">
          <button onClick={handleRun} disabled={loading}
            className={`flex-1 py-2 rounded-xl text-sm font-semibold text-white transition-colors disabled:opacity-50 ${
              activeColor === 'blue' ? 'bg-blue-600 hover:bg-blue-500' :
              activeColor === 'green' ? 'bg-green-600 hover:bg-green-500' :
              'bg-purple-600 hover:bg-purple-500'
            }`}>
            {loading ? 'Processing…' : tab === 'aes' ? (aesMode === 'encrypt' ? '🔒 Encrypt' : '🔓 Decrypt') : tab === 'sha' ? '# Hash' : '🔑 Generate MAC'}
          </button>
          <button onClick={handleClear}
            className="px-4 py-2 rounded-xl text-sm font-semibold text-gray-400 border border-gray-600 hover:bg-gray-700 transition-colors">
            Clear
          </button>
        </div>
      </div>

      {/* Output */}
      <motion.div key={tab + aesMode} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className="space-y-3 mb-6">
        {tab === 'aes' && (
          <OutputBox
            label={aesMode === 'encrypt' ? 'Ciphertext (Base64)' : 'Decrypted Plaintext'}
            value={aesOutput}
            error={aesError}
            color="blue"
          />
        )}
        {tab === 'sha' && (
          <OutputBox label="SHA-256 Hash (64 hex chars)" value={shaOutput} color="green" />
        )}
        {tab === 'hmac' && (
          <OutputBox label="HMAC-SHA256 (64 hex chars)" value={hmacOutput} color="purple" />
        )}
      </motion.div>

      {/* Concept cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {[
          { color: 'blue', title: 'AES-256 — Reversible', points: ['Uses PBKDF2 key derivation', 'Random IV + salt per encryption', 'AES-GCM authenticated mode', 'Wrong key = decryption error'] },
          { color: 'green', title: 'SHA-256 — Irreversible', points: ['Fixed 64-char hex output', 'Same input → same hash always', 'One character change → completely different hash', 'Cannot be reversed'] },
          { color: 'purple', title: 'HMAC — Authentication', points: ['Combines SHA-256 + secret key', 'Proves message integrity', 'Proves sender identity', 'Used in JWT, OAuth, APIs'] },
        ].map((card) => (
          <div key={card.color} className={`rounded-2xl border p-4 text-xs ${
            card.color === 'blue' ? 'bg-blue-900/20 border-blue-700' :
            card.color === 'green' ? 'bg-green-900/20 border-green-700' :
            'bg-purple-900/20 border-purple-700'
          }`}>
            <p className={`font-bold mb-2 ${
              card.color === 'blue' ? 'text-blue-400' :
              card.color === 'green' ? 'text-green-400' : 'text-purple-400'
            }`}>{card.title}</p>
            <ul className="space-y-1 text-gray-400">
              {card.points.map((p, i) => <li key={i}>• {p}</li>)}
            </ul>
          </div>
        ))}
      </div>
    </ModuleLayout>
  );
}
