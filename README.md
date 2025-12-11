# 🔊 VoiceForge - Text to Speech Generator

Convert text to natural-sounding AI audio using OpenAI's TTS API. Create an account, paste your text, select a voice, and download high-quality MP3 files.

![Tech Stack](https://img.shields.io/badge/Node.js-Express-green) ![Tech Stack](https://img.shields.io/badge/React-Vite-blue) ![Tech Stack](https://img.shields.io/badge/OpenAI-TTS-orange) ![Tech Stack](https://img.shields.io/badge/Supabase-Auth-purple)

## Features

- 🔐 User authentication (signup/login)
- 🎙️ 6 AI voice options (Alloy, Echo, Fable, Onyx, Nova, Shimmer)
- 📝 Up to 4,096 characters per generation
- 🎧 In-browser audio preview
- ⬇️ MP3 download

## Tech Stack

| Layer | Technology |
|-------|------------|
| Backend | Node.js + Express |
| Frontend | React + Vite |
| Auth & DB | Supabase |
| TTS API | OpenAI TTS |

---

## Quick Start

### 1. Prerequisites

- Node.js 18+
- OpenAI API key ([Get one here](https://platform.openai.com/api-keys))
- Supabase project ([Create one here](https://supabase.com))

### 2. Clone & Install

```bash
# Install backend dependencies
cd backend
npm install

# Install frontend dependencies
cd ../frontend
npm install
```

### 3. Configure Environment

**Backend** (`backend/.env`):
```
OPENAI_API_KEY=sk-your-openai-key
SUPABASE_URL=https://your-project.supabase.co
SUPABASE_ANON_KEY=your-supabase-anon-key
PORT=3001
```

**Frontend** (`frontend/.env`):
```
VITE_SUPABASE_URL=https://your-project.supabase.co
VITE_SUPABASE_ANON_KEY=your-supabase-anon-key
```

### 4. Run the App

```bash
# Terminal 1: Start backend
cd backend
npm run dev

# Terminal 2: Start frontend
cd frontend
npm run dev
```

Open http://localhost:5173 in your browser.

---

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/auth/signup` | Create account |
| POST | `/api/auth/login` | Login |
| GET | `/api/auth/me` | Get current user |
| POST | `/api/tts/generate` | Generate speech (auth required) |
| GET | `/api/tts/voices` | List available voices |
| GET | `/api/health` | Health check |

---

## Supabase Setup

1. Create a new Supabase project
2. Go to **Settings > API** to get your URL and anon key
3. Authentication is handled automatically by Supabase Auth

No database tables required for MVP - Supabase Auth handles user storage.

---

## Deployment (Railway)

### Backend
1. Connect your GitHub repo to Railway
2. Set root directory to `/backend`
3. Add environment variables
4. Deploy

### Frontend
1. Create another service in Railway
2. Set root directory to `/frontend`
3. Add environment variables
4. Build command: `npm run build`
5. Start command: `npm run preview`

---

## Project Structure

```
day3/
├── backend/
│   ├── server.js          # Express server + all routes
│   ├── package.json
│   └── env.example.txt    # Environment template
│
├── frontend/
│   ├── src/
│   │   ├── App.jsx        # Routes & auth state
│   │   ├── index.css      # VoiceForge design system
│   │   ├── lib/
│   │   │   ├── supabase.js
│   │   │   └── api.js
│   │   └── pages/
│   │       ├── Login.jsx
│   │       ├── Signup.jsx
│   │       └── Generator.jsx
│   ├── package.json
│   └── vite.config.js
│
├── scope.md               # Project scope
├── mvp.md                 # MVP definition
├── design.md              # UI design spec
└── README.md
```

---

## License

MIT

