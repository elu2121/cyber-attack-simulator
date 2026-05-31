# Cyber Attack Simulator & Defense Learning Platform
## Individual Project Submission

**Subject:** Security Demo Platform — Cybersecurity Concepts  
**Project Type:** Individual Submission  
**Tech Stack:** React 18, Vite, Tailwind CSS, Framer Motion, Web Crypto API  
**Academic Year:** 2025 / 2026  

---

## 1. Executive Summary

The Cyber Attack Simulator & Defense Learning Platform is a fully browser-based, interactive educational application that simulates eight common cybersecurity attack scenarios in a completely safe environment. No real attacks are executed at any point — all demonstrations are simulations designed purely for educational purposes.

The platform covers the full cybersecurity module including phishing, SQL injection, cross-site scripting, password security, DDoS attacks, ransomware, and cryptographic operations. It includes a 20-question security quiz, a progress tracking system, and an achievement badge system to motivate learning.

> ⚠️ **Educational Simulation Only — No real attacks are performed.**

---

## 2. Project Objectives

1. Simulate phishing attacks so users can identify suspicious emails in a safe environment
2. Demonstrate SQL injection and show how parameterized queries prevent it
3. Show how XSS works and how output encoding stops malicious scripts
4. Analyse password strength using entropy calculations and crack time estimates
5. Visualise a DDoS attack with animated traffic and demonstrate defence activation
6. Simulate a ransomware infection on a fake file system with an infection timeline
7. Provide an interactive encryption lab covering AES-256, SHA-256, and HMAC-SHA256
8. Test user knowledge with a 20-question cybersecurity quiz with instant feedback
9. Track progress and award achievement badges stored in the browser's localStorage

---

## 3. Modules Overview

### Module 1 — Phishing Simulator 🎣
- Presents 6 realistic emails (mix of legitimate and phishing)
- User classifies each email as legitimate or phishing
- After selection: shows correct answer, detailed explanation, and highlighted suspicious indicators
- Tracks score across all emails
- **Key learning:** How to identify urgency language, spoofed domains, and credential requests

### Module 2 — SQL Injection Simulator 💉
- Simulates a vulnerable login form
- Preset payloads: normal login, `' OR '1'='1`, comment injection, UNION attack
- Displays the generated SQL query in real time
- Shows side-by-side comparison of vulnerable vs parameterized (safe) code
- **Key learning:** How SQL injection bypasses authentication and how prepared statements prevent it

### Module 3 — XSS Simulator 📜
- Comment submission box accepting any user input
- Shows what would happen on a vulnerable site (raw input rendered)
- Shows what happens on a secure site (HTML-escaped output)
- Displays raw vs escaped comparison side by side
- **Key learning:** How output encoding prevents script injection

### Module 4 — Password Strength Analyzer 🔐
- Real-time analysis of any password entered
- Calculates: entropy (bits), estimated crack time, character set analysis
- Strength categories: Very Weak → Very Strong
- Provides specific improvement recommendations
- **Key learning:** What makes a password strong and how entropy is calculated

### Module 5 — DDoS Visualizer 🌐
- Animated packet visualization: users → server
- Normal mode: low traffic, healthy server
- Attack mode: flood of red packets, server load climbs to 100%
- Defence activation: Firewall / Rate Limiting / Load Balancer
- Server recovers when defence is activated
- **Key learning:** How DDoS works and how rate limiting and load balancing mitigate it

### Module 6 — Ransomware Demo 🦠
- Fake file system: report.docx, notes.pdf, photo.jpg, database.sql, budget.xlsx, backup.zip
- Simulation encrypts files one by one (filename.ext → filename.ext.locked)
- Infection timeline shows each stage of the attack
- Ransom note displayed after encryption completes
- Defence recommendations panel
- **Key learning:** How ransomware spreads, encrypts, and how backups are the best defence

### Module 7 — Encryption & Decryption Lab 🔐
- **AES-256:** Encrypt plaintext with a secret key → Base64 ciphertext. Decrypt ciphertext back to plaintext. Wrong key shows error.
- **SHA-256:** One-way hash producing a 64-character hex digest. No decrypt option (irreversible by design).
- **HMAC-SHA256:** Keyed hash proving both message integrity and sender authenticity.
- All operations use the native Web Crypto API — no external libraries
- **Key learning:** Difference between symmetric encryption, hashing, and message authentication

### Module 8 — Security Quiz 🧠
- 20 multiple-choice questions across all attack categories
- Topics: Phishing, SQL Injection, XSS, DDoS, Malware, Password Security
- Instant feedback with explanation after each answer
- Final score with percentage and Pass/Fail status (60% pass mark)
- High score stored in localStorage

---

## 4. Additional Features

### Progress Tracking
- Completed modules stored in localStorage
- Progress bar on dashboard: X / 7 modules completed
- Persists across browser sessions

### Achievement Badges
| Badge | Condition |
|---|---|
| 🎣 Phishing Detective | Complete Phishing Simulator |
| 🛡️ SQL Defender | Complete SQL Injection Simulator |
| 🔍 XSS Hunter | Complete XSS Simulator |
| 🔐 Password Expert | Complete Password Analyzer |
| 🌐 DDoS Defender | Complete DDoS Visualizer |
| 🦠 Malware Analyst | Complete Ransomware Demo |
| 🏆 Cybersecurity Master | Complete all 6 attack modules |

### Activity History
- Tracks module visits, quiz attempts, and scores
- Stored in localStorage (last 50 activities)

---

## 5. System Architecture

```
Browser (Client Only)
│
├── React 18 — UI components and state management
├── React Router DOM — client-side routing between modules
├── Framer Motion — animations (DDoS packets, progress bars, transitions)
├── Tailwind CSS — responsive dark-themed styling
├── Web Crypto API — AES-256, SHA-256, HMAC-SHA256 (built into browser)
└── localStorage — progress, badges, quiz scores
```

No backend server. No database. No external API calls. Everything runs in the browser.

---

## 6. Project File Structure

```
crypto-visual-lab/
├── src/
│   ├── components/
│   │   ├── Navbar.jsx              ← Navigation bar with dark mode toggle
│   │   ├── AttackCard.jsx          ← Dashboard module cards
│   │   ├── ProgressTracker.jsx     ← Progress bar component
│   │   ├── AchievementBadge.jsx    ← Badge display component
│   │   ├── ResultPanel.jsx         ← Pass/fail result display
│   │   └── ModuleLayout.jsx        ← Shared page layout wrapper
│   ├── pages/
│   │   ├── Dashboard.jsx           ← Landing page with all module cards
│   │   ├── PhishingSimulator.jsx   ← Phishing email classifier
│   │   ├── SQLInjectionSimulator.jsx ← SQL injection demo
│   │   ├── XSSSimulator.jsx        ← XSS demo with encoding comparison
│   │   ├── PasswordAnalyzer.jsx    ← Password strength calculator
│   │   ├── DDoSVisualizer.jsx      ← Animated DDoS simulation
│   │   ├── RansomwareDemo.jsx      ← Fake file system encryption demo
│   │   ├── EncryptionLab.jsx       ← AES/SHA/HMAC interactive lab
│   │   └── SecurityQuiz.jsx        ← 20-question cybersecurity quiz
│   ├── data/
│   │   ├── phishingEmails.js       ← 6 email scenarios with indicators
│   │   └── quizQuestions.js        ← 20 quiz questions with explanations
│   ├── hooks/
│   │   ├── useProgress.js          ← localStorage progress management
│   │   └── useAchievements.js      ← Badge unlock logic
│   ├── App.jsx                     ← Root component with routing
│   ├── main.jsx                    ← React DOM entry point
│   └── index.css                   ← Tailwind base styles
├── index.html
├── vite.config.js
├── tailwind.config.js
├── package.json
└── README.md
```

---

## 7. How to Run the Project

### Prerequisites
- Node.js version 18 or higher
- npm (included with Node.js)

### Steps

```bash
# 1. Open the project folder
cd crypto-visual-lab

# 2. Install dependencies (first time only)
npm install

# 3. Start the development server
npm run dev

# 4. Open in browser
# Go to: http://localhost:5173
```

### Build for Production
```bash
npm run build
# Output is in the /dist folder — ready to deploy to Vercel or Netlify
```

---

## 8. Technologies Used

| Technology | Version | Purpose |
|---|---|---|
| React | 18 | UI components and state management |
| Vite | 8 | Build tool and development server |
| Tailwind CSS | 3 | Utility-first responsive styling |
| Framer Motion | 12 | Animations and transitions |
| React Router DOM | 7 | Client-side page routing |
| React Icons | 5 | Icon library |
| Web Crypto API | Browser built-in | AES-256, SHA-256, HMAC-SHA256 |

---

## 9. Security & Educational Compliance

- ✅ No real attacks are executed at any point
- ✅ No external network requests — all processing is local
- ✅ No real files are accessed or modified
- ✅ XSS simulator never executes injected JavaScript
- ✅ SQL simulator never connects to a real database
- ✅ Ransomware demo never accesses the real file system
- ✅ All cryptographic operations use the browser's built-in Web Crypto API
- ✅ Educational warning displayed prominently on the dashboard

---

## 10. References

- MDN Web Docs — Web Crypto API: https://developer.mozilla.org/en-US/docs/Web/API/Web_Crypto_API
- OWASP Top 10: https://owasp.org/www-project-top-ten/
- NIST FIPS 197 — AES Standard: https://csrc.nist.gov/publications/fips/fips197/fips-197.pdf
- NIST FIPS 180-4 — SHA-256: https://csrc.nist.gov/publications/fips/fips180-4/fips-180-4.pdf
- RFC 2104 — HMAC: https://www.rfc-editor.org/rfc/rfc2104
- React Documentation: https://react.dev
- Framer Motion Documentation: https://www.framer.com/motion/
- Course Reference: Security Demo Platform Documentation (provided by instructor)
