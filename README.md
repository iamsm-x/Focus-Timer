# FOCUS – Pomodoro Study App

**A simple and responsive productivity timer designed to help you stay focused, manage study sessions, and build consistent work habits.**

🌐 **Live Demo:** [https://focus-timer-murex-omega.vercel.app/](https://focus-timer-murex-omega.vercel.app/)

## ✨ Features

- **Focus Timer:** Default 25-minute focus sessions.
- **Break Timer:** Default 5-minute break sessions.
- **Custom Durations:** Configure focus and break intervals from 1 to 180 minutes.
- **Pause & Reset:** Control sessions at any time.
- **Daily Statistics:** Track completed focus sessions and total focus time.
- **Daily Streak:** Track consecutive days with completed focus sessions.
- **Sound Notifications:** Audio alert when a session ends.
- **Persistent Preferences:** Save sound settings and focus-date history locally.
- **Responsive Design:** Works across desktop and mobile devices.

## 🛠️ Tech Stack

- HTML
- CSS
- JavaScript
- Vite
- Web Audio API
- Local Storage

## 🚀 Run Locally

**Requirements:** Node.js 18+ and npm.

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
cd FOCUS
npm install
npm run dev
```

Open the local URL provided by Vite, usually:

[http://localhost:5173](http://localhost:5173)

## 🧪 Build & Testing

Run tests:

```bash
npm test
```

Create a production build:

```bash
npm run build
```

Preview the production build:

```bash
npm run preview
```

The production-ready static files are generated in the `dist/` directory.

## ⚙️ How It Works

- Focus and break timers use deadline-based countdowns to remain accurate when browser tabs are inactive.
- Timer settings apply to the next reset or interval.
- Only completed focus sessions count toward daily statistics.
- Daily statistics use the browser's local calendar date.
- Sound preferences and completed focus-date history persist using local storage.
- Session totals and focus time are maintained in memory.

## 🌐 Deployment

FOCUS is a static Vite application and can be deployed using Vercel or Netlify.

**Vercel configuration:**

| Setting | Value |
|---|---|
| Framework Preset | Vite |
| Build Command | `npm run build` |
| Output Directory | `dist` |
| Install Command | `npm install` |

No backend, database, environment variables, or custom rewrite rules are required.

## 📚 What I Learned

- JavaScript timer and state management.
- Handling browser events and user interactions.
- Using the Web Audio API for sound notifications.
- Working with Local Storage.
- Managing time accurately when browser tabs are throttled.
- Building and deploying responsive applications.

---

**Built to make focused work a daily habit.**
