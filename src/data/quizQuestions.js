export const quizQuestions = [
  // Phishing
  {
    id: 1, topic: 'Phishing',
    question: 'Which of the following is the most common indicator of a phishing email?',
    options: ['Professional logo', 'Urgent language demanding immediate action', 'Correct grammar', 'Known sender domain'],
    answer: 1,
    explanation: 'Phishing emails typically create urgency to pressure victims into acting without thinking.'
  },
  {
    id: 2, topic: 'Phishing',
    question: 'A link in an email shows "paypal.com" but hovering reveals "paypa1.com". This is called:',
    options: ['Spoofing', 'Typosquatting', 'Pharming', 'Vishing'],
    answer: 1,
    explanation: 'Typosquatting uses domain names that look similar to legitimate ones to trick users.'
  },
  {
    id: 3, topic: 'Phishing',
    question: 'What should you do if you receive an unexpected email asking for your password?',
    options: ['Reply with your password', 'Click the link to verify', 'Delete it and report it', 'Forward it to colleagues'],
    answer: 2,
    explanation: 'Legitimate organisations never ask for passwords via email. Always delete and report suspicious emails.'
  },
  // SQL Injection
  {
    id: 4, topic: 'SQL Injection',
    question: "What does the SQL injection payload ' OR '1'='1 do?",
    options: ['Crashes the database', 'Always evaluates to true, bypassing authentication', 'Deletes all records', 'Encrypts the database'],
    answer: 1,
    explanation: "The condition '1'='1' is always true, so the WHERE clause returns all rows, bypassing login checks."
  },
  {
    id: 5, topic: 'SQL Injection',
    question: 'Which technique best prevents SQL injection?',
    options: ['Input length limits', 'Parameterized queries / prepared statements', 'HTTPS', 'Firewall rules'],
    answer: 1,
    explanation: 'Parameterized queries separate SQL code from data, making injection impossible.'
  },
  {
    id: 6, topic: 'SQL Injection',
    question: 'SQL injection is classified as which type of vulnerability?',
    options: ['Network vulnerability', 'Input validation vulnerability', 'Cryptographic weakness', 'Physical security flaw'],
    answer: 1,
    explanation: 'SQL injection exploits insufficient input validation — user input is treated as SQL code.'
  },
  // XSS
  {
    id: 7, topic: 'XSS',
    question: 'What does XSS stand for?',
    options: ['Extra Secure Script', 'Cross-Site Scripting', 'Cross-Server Syntax', 'Extended Security System'],
    answer: 1,
    explanation: 'XSS (Cross-Site Scripting) allows attackers to inject malicious scripts into web pages viewed by other users.'
  },
  {
    id: 8, topic: 'XSS',
    question: 'Which XSS type stores the malicious script in the database?',
    options: ['Reflected XSS', 'DOM-based XSS', 'Stored XSS', 'Blind XSS'],
    answer: 2,
    explanation: 'Stored XSS (persistent XSS) saves the malicious script server-side and serves it to every user who views the page.'
  },
  {
    id: 9, topic: 'XSS',
    question: 'Which of the following best prevents XSS attacks?',
    options: ['Using HTTPS', 'Output encoding / HTML escaping', 'Strong passwords', 'Two-factor authentication'],
    answer: 1,
    explanation: 'Output encoding converts special characters like < > & into safe HTML entities, preventing script execution.'
  },
  // DDoS
  {
    id: 10, topic: 'DDoS',
    question: 'What does DDoS stand for?',
    options: ['Data Denial of Service', 'Distributed Denial of Service', 'Dynamic Denial of System', 'Direct Denial of Service'],
    answer: 1,
    explanation: 'DDoS uses multiple compromised systems (a botnet) to flood a target with traffic.'
  },
  {
    id: 11, topic: 'DDoS',
    question: 'Which defence technique limits the number of requests a single IP can make?',
    options: ['Load balancing', 'Rate limiting', 'Encryption', 'Patching'],
    answer: 1,
    explanation: 'Rate limiting restricts how many requests an IP can send in a time window, reducing DDoS impact.'
  },
  {
    id: 12, topic: 'DDoS',
    question: 'A botnet used in a DDoS attack consists of:',
    options: ['Servers owned by the attacker', 'Compromised devices controlled remotely', 'Virtual machines in the cloud', 'Firewall nodes'],
    answer: 1,
    explanation: 'A botnet is a network of infected devices (bots) controlled by an attacker without the owners\' knowledge.'
  },
  // Malware
  {
    id: 13, topic: 'Malware',
    question: 'What type of malware encrypts your files and demands payment?',
    options: ['Spyware', 'Adware', 'Ransomware', 'Rootkit'],
    answer: 2,
    explanation: 'Ransomware encrypts victim files and demands a ransom (usually cryptocurrency) for the decryption key.'
  },
  {
    id: 14, topic: 'Malware',
    question: 'A Trojan horse differs from a virus because it:',
    options: ['Replicates itself', 'Disguises itself as legitimate software', 'Only affects mobile devices', 'Requires no user interaction'],
    answer: 1,
    explanation: 'Trojans masquerade as legitimate programs to trick users into installing them, unlike viruses which self-replicate.'
  },
  {
    id: 15, topic: 'Malware',
    question: 'Which is the best defence against ransomware?',
    options: ['Paying the ransom quickly', 'Regular offline backups', 'Disabling antivirus', 'Using public Wi-Fi'],
    answer: 1,
    explanation: 'Regular offline backups allow you to restore files without paying the ransom. Paying does not guarantee recovery.'
  },
  // Password Security
  {
    id: 16, topic: 'Password Security',
    question: 'Which password is the strongest?',
    options: ['password123', 'P@ssw0rd', 'Tr0ub4dor&3', 'qwerty'],
    answer: 2,
    explanation: 'Tr0ub4dor&3 uses mixed case, numbers, and symbols with sufficient length, making it much harder to crack.'
  },
  {
    id: 17, topic: 'Password Security',
    question: 'What is a rainbow table attack?',
    options: ['Guessing passwords randomly', 'Using precomputed hash values to crack passwords', 'Intercepting network traffic', 'Social engineering'],
    answer: 1,
    explanation: 'Rainbow tables are precomputed tables of hash values used to reverse hash functions and recover passwords.'
  },
  {
    id: 18, topic: 'Password Security',
    question: 'What does "salting" a password hash do?',
    options: ['Makes it shorter', 'Adds random data to prevent rainbow table attacks', 'Encrypts it twice', 'Stores it in plaintext'],
    answer: 1,
    explanation: 'A salt is random data added to a password before hashing, making each hash unique even for identical passwords.'
  },
  {
    id: 19, topic: 'Password Security',
    question: 'Multi-factor authentication (MFA) requires:',
    options: ['Two passwords', 'Something you know + something you have/are', 'A very long password', 'Biometrics only'],
    answer: 1,
    explanation: 'MFA combines multiple factors: knowledge (password), possession (phone/token), or inherence (biometrics).'
  },
  {
    id: 20, topic: 'Phishing',
    question: 'Spear phishing differs from regular phishing because it:',
    options: ['Uses email attachments', 'Targets specific individuals with personalised content', 'Only targets mobile users', 'Uses phone calls'],
    answer: 1,
    explanation: 'Spear phishing is highly targeted, using personal information about the victim to make the attack more convincing.'
  },
];
