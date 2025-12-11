# Text-to-Speech Generator - Project Scope

## Overview
A web application that converts text to natural-sounding audio using OpenAI's TTS API. Users can create accounts, input text, choose from multiple AI voices, and download high-quality MP3 files.

---

## Tech Stack

| Layer | Technology |
|-------|------------|
| Frontend | React |
| Backend | Node.js + Express |
| Database | Supabase (PostgreSQL) |
| TTS API | OpenAI TTS API |
| Auth | Supabase Auth |
| Deployment | Railway |

---

## Core Features

### 1. User Authentication
- Sign up with email/password
- Login/logout functionality
- Session management with Supabase Auth

### 2. Text-to-Speech Conversion
- Text input field (up to 4096 characters - OpenAI's limit)
- Character counter with limit display
- Voice selection (OpenAI voices: alloy, echo, fable, onyx, nova, shimmer)
- "Generate Audio" button
- Loading state during API processing

### 3. Audio Playback & Download
- In-browser audio player for preview
- Download button for MP3 file

---

## API Endpoints

### Auth (handled by Supabase)
- `POST /api/auth/signup` - Create account
- `POST /api/auth/login` - Login
- `POST /api/auth/logout` - Logout

### TTS
- `POST /api/tts/generate` - Generate audio from text
  - Body: `{ text, voice }`
  - Returns: MP3 audio file

---

## Environment Variables

```
# OpenAI
OPENAI_API_KEY=

# Supabase
SUPABASE_URL=
SUPABASE_ANON_KEY=

# Server
PORT=3001
```

