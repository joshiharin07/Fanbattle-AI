# 🏏 FanBattle AI

> **AI-powered cricket fan engagement platform for IPL**  
> Live predictions • XP/Streaks • Leaderboards • Gemini AI insights • Firebase realtime

![FanBattle AI](https://img.shields.io/badge/FanBattle-AI-orange?style=for-the-badge&logo=cricket)
![Next.js](https://img.shields.io/badge/Next.js-15-black?style=for-the-badge&logo=next.js)
![Firebase](https://img.shields.io/badge/Firebase-11-orange?style=for-the-badge&logo=firebase)
![TypeScript](https://img.shields.io/badge/TypeScript-5-blue?style=for-the-badge&logo=typescript)

---

## ✨ Features (Phase 1 — MVP)

| Feature | Status |
|---------|--------|
| 🏠 Landing Page | ✅ |
| 📊 Live Match Dashboard | ✅ |
| 🎯 Prediction System (4 types) | ✅ |
| ⚡ XP / Streak / Level System | ✅ |
| 🏆 Global Leaderboard | ✅ |
| 🧠 AI Insights (Gemini) | ✅ |
| 🔐 Firebase Auth (Email + Google) | ✅ |
| 📱 Responsive Mobile UI | ✅ |
| 🌙 Dark Sports Theme | ✅ |

---

## 🚀 Quick Start

### 1. Install Dependencies
```bash
npm install
```

### 2. Set Up Environment
```bash
cp .env.example .env.local
```

Fill in your values in `.env.local`:
- **Firebase**: Get from [Firebase Console](https://console.firebase.google.com) → Project Settings → Your Apps
- **Gemini API**: Get from [Google AI Studio](https://aistudio.google.com/app/apikey)

### 3. Run Development Server
```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

> **Note**: The app runs fully with mock IPL data even without Firebase/Gemini configured!

---

## 🔥 Firebase Setup

### Firestore Collections
The app uses these Firestore collections:

```
users/          — User profiles, XP, levels, streaks
predictions/    — All user predictions with outcomes
fan_reactions/  — Match emoji reactions (realtime)
```

### Firebase Rules
```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /users/{userId} {
      allow read: if true;
      allow write: if request.auth != null && request.auth.uid == userId;
    }
    match /predictions/{predId} {
      allow read: if true;
      allow write: if request.auth != null;
    }
    match /fan_reactions/{matchId} {
      allow read: if true;
      allow write: if request.auth != null;
    }
  }
}
```

### Enable Auth Providers
In Firebase Console → Authentication → Sign-in Methods:
- ✅ Email/Password
- ✅ Google

---

## 🧠 Gemini AI

Without an API key, the app uses rich mock insights. With a key:

1. Get from [aistudio.google.com](https://aistudio.google.com/app/apikey)
2. Add to `.env.local`: `GEMINI_API_KEY=your_key`
3. Insights auto-refresh every 30 seconds in the dashboard

---

## 📁 Folder Structure

```
src/
├── app/                    # Next.js App Router pages
│   ├── page.tsx            # Landing page
│   ├── dashboard/          # Live match dashboard
│   ├── predict/            # Prediction center
│   ├── leaderboard/        # Global leaderboard
│   ├── insights/           # AI insights
│   ├── auth/               # Login & signup
│   └── api/ai/insight/     # Gemini API route
├── components/
│   ├── ai/                 # AIInsightsPanel
│   ├── gamification/       # XPStreakCard
│   ├── layout/             # Navbar
│   ├── leaderboard/        # LeaderboardTable
│   ├── match/              # ScoreCard, BallTracker, RunRateChart
│   ├── predictions/        # PredictionPanel
│   └── shared/             # Skeletons, animations
├── lib/
│   ├── firebase/           # config, auth, firestore services
│   ├── store/              # Zustand stores
│   └── mock-data.ts        # IPL demo data
└── types/                  # TypeScript interfaces
```

---

## 🛠 Tech Stack

- **Framework**: Next.js 15 (App Router)
- **Language**: TypeScript (strict mode)
- **Styling**: Tailwind CSS v3
- **State**: Zustand (with persistence)
- **Database**: Firebase Firestore
- **Auth**: Firebase Authentication
- **Charts**: Recharts
- **Animations**: Framer Motion
- **AI**: Google Gemini 1.5 Flash
- **UI**: Radix UI primitives

---

## 📱 Pages

| Route | Description |
|-------|-------------|
| `/` | Landing page with live match preview |
| `/dashboard` | Live match dashboard with real-time ball simulation |
| `/predict` | Prediction center with history |
| `/leaderboard` | Global leaderboard with podium |
| `/insights` | AI-powered match insights |
| `/auth/login` | Sign in page |
| `/auth/signup` | Sign up page |

---

## 🚢 Deployment (Vercel)

```bash
# Deploy to Vercel
npx vercel

# Add environment variables in Vercel Dashboard
# Then deploy production
npx vercel --prod
```

---

## 📄 License

MIT © FanBattle AI — Built for hackathon demo

---

*Built with ❤️ for cricket fans. Powered by Gemini AI.*
