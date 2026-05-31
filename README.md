# 🔐 Cryptography Visual Lab

An interactive, browser-based educational application that visualizes three fundamental cryptographic algorithms in real time — **AES-256**, **SHA-256**, and **HMAC-SHA256**.

Built with React 18, Vite, Tailwind CSS, and the native Web Crypto API. No backend required.

---

## 📸 Features

- **Live updates** — type any text and all three algorithms update instantly
- **AES-256** encryption and decryption with a secret key (blue card)
- **SHA-256** one-way hashing with no decrypt option (green card)
- **HMAC-SHA256** keyed message authentication code (purple card)
- **Copy to clipboard** button on every output
- **Dark mode** toggle (🌙 / ☀️)
- **Test Cases sidebar** — run all 8 test cases from the documentation live
- **Loading indicator** while crypto operations run
- **Clear button** to reset all inputs
- **Password visibility toggle** on the secret key field
- **Character counter** on both input fields
- Fully **responsive** — 3 columns on desktop, stacked on mobile

---

## 🚀 Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) version 18 or higher
- npm (comes with Node.js)

### Installation

```bash
# 1. Go into the project folder
cd crypto-visual-lab

# 2. Install dependencies
npm install

# 3. Start the development server
npm run dev
```

Then open your browser and go to:

```
http://localhost:5173
```

---

## 🛠️ Available Commands

| Command | Description |
|---|---|
| `npm run dev` | Start development server on localhost:5173 |
| `npm run build` | Build for production (output in `/dist`) |
| `npm run preview` | Preview the production build locally |

---

## 📁 Project Structure

```
crypto-visual-lab/
├── public/
│   └── favicon.svg
├── src/
│   ├── components/
│   │   ├── InputPanel.jsx       ← Text + key input fields
│   │   ├── AesCard.jsx          ← AES-256 encrypt/decrypt display
│   │   ├── ShaCard.jsx          ← SHA-256 hash display
│   │   ├── HmacCard.jsx         ← HMAC-SHA256 display
│   │   ├── ConceptBadge.jsx     ← Plain-English explanation per card
│   │   ├── CopyButton.jsx       ← Reusable copy to clipboard button
│   │   └── TestSidebar.jsx      ← Sliding test cases panel
│   ├── hooks/
│   │   ├── useCrypto.js         ← All Web Crypto API logic
│   │   └── useTestRunner.js     ← Test case runner logic
│   ├── App.jsx                  ← Root layout and state
│   ├── main.jsx                 ← React DOM entry point
│   └── index.css                ← Tailwind base import
├── index.html
├── vite.config.js
├── tailwind.config.js
└── package.json
```

---

## 🔑 How the Algorithms Work

### AES-256 (Blue Card) — Reversible

- Uses **AES-GCM** mode with a 256-bit key
- The passphrase is strengthened using **PBKDF2** key derivation (100,000 iterations)
- A random **IV** (12 bytes) and **salt** (16 bytes) are generated for every encryption
- Output is **Base64-encoded** ciphertext with salt + IV prepended
- Click **Decrypt** to reverse the process with the same key
- Wrong key → error message displayed

### SHA-256 (Green Card) — Irreversible

- Produces a fixed **64-character hex digest** for any input
- Same input always produces the same output (deterministic)
- There is **no decrypt button** — SHA-256 cannot be reversed
- Used in: password storage, Git commit hashes, digital certificates

### HMAC-SHA256 (Purple Card) — Irreversible

- Combines SHA-256 with a **secret key** to produce a Message Authentication Code
- Change the message OR the key → output changes completely
- Proves both **integrity** (message not tampered) and **authenticity** (sender has the key)
- Used in: JWT tokens, API authentication headers, OAuth 2.0

---

## 🧪 Test Cases

Click the **🧪 Tests** button in the top-right corner to open the test sidebar.

Press **▶ Run All Tests** to execute all 8 test cases live in the browser:

| # | Test | Expected Result |
|---|---|---|
| 1 | Empty input | No errors thrown |
| 2 | SHA-256 of 'A' | Starts with `559aead…` |
| 3 | SHA-256 of 'hello' | `2cf24dba…` (known vector) |
| 4 | AES encrypt → decrypt | Decrypted text matches original |
| 5 | AES wrong key | Decryption error shown |
| 6 | HMAC key change | Different keys → different MACs |
| 7 | Special characters (!@#$%^&*) | UTF-8 handled correctly |
| 8 | Long input (1,000 chars) | All algorithms complete without freezing |

---

## 🌐 Deployment

### Deploy to Vercel

1. Push the project to a GitHub repository
2. Go to [vercel.com](https://vercel.com) and sign in
3. Click **Add New Project** and import your GitHub repo
4. Leave all settings as default — Vercel detects Vite automatically
5. Click **Deploy**

### Deploy to Netlify

1. Run `npm run build` to create the `/dist` folder
2. Go to [netlify.com](https://netlify.com) and drag the `/dist` folder onto the dashboard

---

## ⚠️ Important Notes

- The **Web Crypto API** requires a **secure context** — it works on `localhost` and `https://` URLs only. It will not work if you open `index.html` directly as a `file://` URL.
- All cryptographic operations run **entirely in the browser** — no data is sent to any server.

---

## 📚 References

- [MDN Web Docs — Web Crypto API](https://developer.mozilla.org/en-US/docs/Web/API/Web_Crypto_API)
- [NIST FIPS 197 — AES Standard](https://csrc.nist.gov/publications/fips/fips197/fips-197.pdf)
- [NIST FIPS 180-4 — SHA-256 Standard](https://csrc.nist.gov/publications/fips/fips180-4/fips-180-4.pdf)
- [RFC 2104 — HMAC](https://www.rfc-editor.org/rfc/rfc2104)
- [React Docs — Custom Hooks](https://react.dev/learn/reusing-logic-with-custom-hooks)
- [Vite Docs](https://vitejs.dev/guide/)

---

## 🎓 Academic Context

This project was built as an individual submission for the **Security Demo Platform — Cybersecurity Concepts** module (2025/2026 Academic Year). It implements the Interactive Cryptography Lab feature described in the course documentation, covering AES-256, SHA-256, and HMAC-SHA256.
