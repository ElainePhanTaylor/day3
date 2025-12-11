# Text-to-Speech Generator - MVP

## The Magic Loop (30 seconds or less)
1. User logs in → 2. Pastes text → 3. Picks voice → 4. Downloads audio ✨

---

## Tech Stack

| What | Tech |
|------|------|
| Server | Node.js + Express |
| Database | Supabase PostgreSQL |
| Auth | Supabase Auth |
| TTS | OpenAI TTS API |

---

## MVP Features

### 1. Authentication
- Sign up with email/password
- Login
- Logout

### 2. Text-to-Speech
- One textarea for text input
- One dropdown with 6 voices (alloy, echo, fable, onyx, nova, shimmer)
- One "Generate" button
- Audio streams directly back → auto-downloads as MP3

---

## Backend API (3 Endpoints)

```
POST /api/auth/signup     → Create account
POST /api/auth/login      → Get session
POST /api/tts/generate    → Text in, MP3 out
```

---

## Success Criteria

✅ New user signs up in < 10 seconds  
✅ Logged-in user generates audio in < 20 seconds  
✅ MP3 downloads and plays perfectly  
✅ All 6 OpenAI voices work

