import { useState, useEffect } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Dashboard from './pages/Dashboard';
import PhishingSimulator from './pages/PhishingSimulator';
import SQLInjectionSimulator from './pages/SQLInjectionSimulator';
import XSSSimulator from './pages/XSSSimulator';
import PasswordAnalyzer from './pages/PasswordAnalyzer';
import DDoSVisualizer from './pages/DDoSVisualizer';
import RansomwareDemo from './pages/RansomwareDemo';
import SecurityQuiz from './pages/SecurityQuiz';
import EncryptionLab from './pages/EncryptionLab';

export default function App() {
  const [dark, setDark] = useState(true);

  useEffect(() => {
    document.documentElement.classList.toggle('dark', dark);
  }, [dark]);

  return (
    <BrowserRouter>
      <div className="min-h-screen bg-gray-900 dark:bg-gray-900">
        <Navbar dark={dark} onToggleDark={() => setDark((d) => !d)} />
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/phishing" element={<PhishingSimulator />} />
          <Route path="/sql" element={<SQLInjectionSimulator />} />
          <Route path="/xss" element={<XSSSimulator />} />
          <Route path="/password" element={<PasswordAnalyzer />} />
          <Route path="/ddos" element={<DDoSVisualizer />} />
          <Route path="/ransomware" element={<RansomwareDemo />} />
          <Route path="/quiz" element={<SecurityQuiz />} />
          <Route path="/encryption" element={<EncryptionLab />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}
