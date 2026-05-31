import { useMemo } from 'react';

export const BADGES = [
  { id: 'phishing',   label: 'Phishing Detective',   icon: '🎣', moduleId: 'phishing',   description: 'Completed the Phishing Simulator' },
  { id: 'sql',        label: 'SQL Defender',          icon: '🛡️', moduleId: 'sql',        description: 'Completed the SQL Injection Simulator' },
  { id: 'xss',        label: 'XSS Hunter',            icon: '🔍', moduleId: 'xss',        description: 'Completed the XSS Simulator' },
  { id: 'password',   label: 'Password Expert',       icon: '🔐', moduleId: 'password',   description: 'Completed the Password Analyzer' },
  { id: 'ddos',       label: 'DDoS Defender',         icon: '🌐', moduleId: 'ddos',       description: 'Completed the DDoS Visualizer' },
  { id: 'ransomware', label: 'Malware Analyst',       icon: '🦠', moduleId: 'ransomware', description: 'Completed the Ransomware Demo' },
  { id: 'master',     label: 'Cybersecurity Master',  icon: '🏆', moduleId: null,         description: 'Completed all 6 attack modules' },
];

export function useAchievements(completedModules) {
  return useMemo(() => {
    const moduleIds = ['phishing', 'sql', 'xss', 'password', 'ddos', 'ransomware'];
    const allDone = moduleIds.every((id) => completedModules.includes(id));

    return BADGES.map((badge) => ({
      ...badge,
      earned: badge.id === 'master'
        ? allDone
        : completedModules.includes(badge.moduleId),
    }));
  }, [completedModules]);
}
