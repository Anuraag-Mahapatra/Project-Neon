# ☢️ Project-NEON

> **A timed, browser-based cybersecurity escape room built with React, Node.js, and SQLite.**  
> Exploit DevTools, cookies, SQL injection, and Base64 decoding to stop a reactor meltdown in 3 minutes.

![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![Node.js](https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=nodedotjs&logoColor=white)
![Express](https://img.shields.io/badge/Express.js-000000?style=for-the-badge&logo=express&logoColor=white)
![SQLite](https://img.shields.io/badge/SQLite-07405E?style=for-the-badge&logo=sqlite&logoColor=white)

---

## 📖 The Storyline

A critical failure has been triggered at the **NEON Reactor Facility**. Automated containment protocols have locked down the main control terminal, and you have **180 seconds** before a catastrophic core meltdown.

Your mission: bypass the terminal's security layers, escalate your privileges, extract the emergency override codes, and stabilize the reactor before the timer hits zero.

---

## ✨ Key Features

- **Terminal-Themed UI:** An immersive, locked-down reactor control interface designed to simulate a high-stakes breach scenario.
- **3-Minute Countdown Timer:** Real-time pressure with dynamic visual feedback as the meltdown approaches.
- **4 Hands-On Security Stages:** Progressive web exploitation challenges that teach real-world vulnerability concepts.
- **Built-in AI Hint Assistant:** Stuck on a stage? Query the integrated assistant for spoiler-free nudges without leaving the terminal.
- **Zero-Config In-Memory Database:** Uses in-memory SQLite so every session starts fresh and resets cleanly without leaving leftover data.

---

## 🧩 Challenge Stages (Spoiler-Free)

| Stage | Security Concept | Objective |
| :--- | :--- | :--- |
| **Stage 1** | **Client-Side / DevTools Tampering** | Bypass a locked UI restriction on the control panel. |
| **Stage 2** | **Cookie Manipulation** | Escalate your session privileges to gain administrative access. |
| **Stage 3** | **SQL Injection (SQLi)** | Extract restricted override credentials from the facility database. |
| **Stage 4** | **Encoding & Decoding (Base64)** | Decode the final shutdown sequence to stabilize the reactor core. |

---

## 🛠️ Tech Stack

- **Frontend:** React, CSS (Terminal / Cyberpunk styling)
- **Backend:** Node.js, Express.js
- **Database:** SQLite (In-Memory)
- **AI Integration:** Integrated hint assistant API

---

## 🚀 Getting Started

### Prerequisites

Make sure you have [Node.js](https://nodejs.org/) (v16 or higher) and `npm` installed on your machine.

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/<your-username>/Project-Neon.git
   cd Project-Neon
   ```

2. **Install dependencies**
   ```bash
   # Install backend dependencies
   cd backend
   npm install

   # Install frontend dependencies
   cd frontend
   npm install
   ```

3. **Configure environment variables** (if using the AI hint assistant)
   Create a `.env` file in the `server` directory:
   ```env
   PORT=5000
   AI_API_KEY=your_api_key_here
   ```

4. **Run the application**
   ```bash
   # Start the backend server (from /backend)
   npm start

   # Start the frontend dev server (from /frontend)
   npm run dev
   ```

5. **Play!**
   Open your browser and navigate to `http://localhost:5173` (or the port shown in your terminal). Good luck!

---

## ⚠️ Educational Disclaimer

**Project-NEON** contains intentional security vulnerabilities (such as SQL injection and insecure cookie handling) strictly for **educational purposes** and hands-on cybersecurity training. Do not deploy this application in a production environment or use these techniques against systems you do not have explicit permission to test.

---

## 📄 License

This project is open source and available under the [MIT License](LICENSE).