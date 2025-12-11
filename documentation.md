# 📚 VoiceForge Documentation for Beginners

Welcome to the team! This guide will help you understand how VoiceForge works, using real-world metaphors to make everything click.

---

## 🌍 The Big Picture: What Is This App?

**VoiceForge** is like a **magic recording studio** where:
1. You type words
2. An AI voice actor reads them aloud
3. You get an MP3 file to keep

That's it! But behind the scenes, there's a lot happening. Let's explore.

---

## 🏗️ Architecture: The Restaurant Metaphor

Imagine VoiceForge as a **restaurant**:

```
┌─────────────────────────────────────────────────────────────────┐
│                         THE RESTAURANT                          │
├─────────────────────────────────────────────────────────────────┤
│                                                                 │
│   👤 CUSTOMER          🍽️ WAITER           👨‍🍳 KITCHEN           │
│   (Frontend)          (Backend API)       (OpenAI TTS)         │
│                                                                 │
│   "I want the         Takes order,        Actually makes       │
│    pasta please"      checks if you       the food             │
│                       can pay                                  │
│                                                                 │
│                       🚪 BOUNCER                                │
│                       (Supabase Auth)                          │
│                       Checks your ID                           │
│                       at the door                              │
│                                                                 │
└─────────────────────────────────────────────────────────────────┘
```

| Restaurant Part | App Equivalent | What It Does |
|-----------------|----------------|--------------|
| **Customer** | React Frontend | What you see and interact with |
| **Waiter** | Express Backend | Takes requests, delivers responses |
| **Bouncer** | Supabase Auth | Checks if you're allowed in |
| **Kitchen** | OpenAI TTS API | Does the actual "cooking" (text→audio) |
| **Menu** | API Endpoints | What you can order |

---

## 📁 File Structure Explained

```
day3/
├── backend/                  🍽️ THE WAITER'S STATION
│   ├── server.js            The waiter's brain - knows all orders
│   └── package.json         Waiter's tools and supplies list
│
├── frontend/                 👤 THE CUSTOMER'S EXPERIENCE  
│   ├── src/
│   │   ├── App.jsx          The restaurant's floor plan
│   │   ├── index.css        How the restaurant looks (decor)
│   │   ├── lib/
│   │   │   ├── supabase.js  Your membership card
│   │   │   └── api.js       How to call the waiter
│   │   └── pages/
│   │       ├── Login.jsx    The entrance door
│   │       ├── Signup.jsx   Getting a membership
│   │       └── Generator.jsx The main dining room
│   └── vite.config.js       Restaurant's electrical wiring
```

---

## 🔑 Authentication: The Nightclub Bouncer

**Metaphor:** Think of Supabase Auth as a **nightclub bouncer**.

### How It Works:

```
1. SIGNING UP (Getting on the VIP list)
   ┌─────────────────────────────────────────┐
   │  You: "I'd like to join"                │
   │  Bouncer: "Give me your email & a       │
   │           password you'll remember"     │
   │  You: "here you go"                     │
   │  Bouncer: *writes you into the book*    │
   │           "You're in! Here's your       │
   │            VIP wristband (token)"       │
   └─────────────────────────────────────────┘

2. LOGGING IN (Coming back another night)
   ┌─────────────────────────────────────────┐
   │  You: "I'm on the list - here's my      │
   │        email and password"              │
   │  Bouncer: *checks the book*             │
   │           "Yep, you're good. Here's     │
   │            a fresh wristband (token)"   │
   └─────────────────────────────────────────┘

3. ACCESSING THE APP (Showing your wristband)
   ┌─────────────────────────────────────────┐
   │  Every time you order something, you    │
   │  flash your wristband (token).          │
   │  The waiter checks it's legit before    │
   │  taking your order.                     │
   └─────────────────────────────────────────┘
```

### The Token (Wristband)

When you log in, Supabase gives you an **access token**. It's like a wristband with your name encoded in it. 

```javascript
// This is what a token looks like (simplified)
{
  user_id: "abc123",
  email: "you@email.com",
  expires: "2024-01-15T10:00:00"
}
```

Every request to the backend includes this token so the server knows WHO is asking.

---

## 🔄 The Request Journey: Sending a Letter

**Metaphor:** Making an API request is like **sending a letter through the postal service**.

### Example: Generating Speech

```
┌─────────────────────────────────────────────────────────────────┐
│                                                                 │
│  1. YOU WRITE A LETTER                                          │
│     ┌──────────────────────────────────┐                        │
│     │ To: /api/tts/generate            │                        │
│     │ From: user@email.com             │                        │
│     │ Auth: Bearer abc123xyz           │  ← Your wristband      │
│     │                                  │                        │
│     │ Dear Server,                     │                        │
│     │ Please say "Hello world"         │                        │
│     │ in the Nova voice.               │                        │
│     │                                  │                        │
│     │ Sincerely, Me                    │                        │
│     └──────────────────────────────────┘                        │
│                        │                                        │
│                        ▼                                        │
│  2. POST OFFICE (Internet) DELIVERS IT                          │
│                        │                                        │
│                        ▼                                        │
│  3. SERVER RECEIVES & PROCESSES                                 │
│     - Checks your wristband ✓                                   │
│     - Reads your request                                        │
│     - Calls OpenAI's kitchen                                    │
│     - Waits for the audio                                       │
│                        │                                        │
│                        ▼                                        │
│  4. SERVER SENDS RESPONSE LETTER BACK                           │
│     ┌──────────────────────────────────┐                        │
│     │ To: user@email.com               │                        │
│     │ From: Server                     │                        │
│     │                                  │                        │
│     │ Here's your audio file! 🎵        │                        │
│     │ [MP3 data attached]              │                        │
│     └──────────────────────────────────┘                        │
│                                                                 │
└─────────────────────────────────────────────────────────────────┘
```

### HTTP Methods (Types of Letters)

| Method | Metaphor | Example |
|--------|----------|---------|
| **GET** | "Please send me information" | Get list of voices |
| **POST** | "Here's data, do something with it" | Generate speech |
| **PUT** | "Update this existing thing" | (Not used in MVP) |
| **DELETE** | "Remove this thing" | (Not used in MVP) |

---

## 🎭 The Backend: Your Helpful Waiter

The `server.js` file is the brain of our waiter. Let's walk through it:

### Section 1: Setting Up (Opening the Restaurant)

```javascript
// These are like getting your tools ready before the shift
const express = require('express');     // The waiter's tray
const cors = require('cors');           // Allows customers from anywhere
const OpenAI = require('openai');       // Phone line to the kitchen

const app = express();                  // Create our waiter
const PORT = 3001;                      // Which door to stand at
```

**Metaphor:** This is like a waiter arriving at work, putting on their apron, and grabbing their notepad.

### Section 2: The Bouncer (Auth Middleware)

```javascript
const authMiddleware = async (req, res, next) => {
  // Check for wristband
  const token = req.headers.authorization;
  
  // Verify with Supabase (check the VIP list)
  const { user, error } = await supabase.auth.getUser(token);
  
  if (error) {
    return res.status(401).json({ error: 'No wristband, no service!' });
  }
  
  // Wristband is valid, let them through
  req.user = user;
  next();  // "You may proceed to your table"
};
```

**Metaphor:** `next()` is like the bouncer nodding and stepping aside to let you in.

### Section 3: The Menu (API Endpoints)

```javascript
// POST /api/tts/generate - The main dish! 🌟
app.post('/api/tts/generate', authMiddleware, async (req, res) => {
  const { text, voice } = req.body;  // What did they order?
  
  // Call OpenAI (send order to kitchen)
  const audio = await openai.audio.speech.create({
    model: 'tts-1',
    voice: voice,
    input: text,
  });
  
  // Serve the dish (send audio back)
  res.send(audio);
});
```

**Metaphor:** This endpoint is like ordering "Pasta with Nova sauce" – you specify WHAT you want (text) and HOW you want it (voice).

---

## ⚛️ The Frontend: The Customer Experience

### App.jsx: The Floor Plan

```jsx
function App() {
  const [session, setSession] = useState(null);  // Do you have a wristband?
  
  return (
    <Routes>
      {/* No wristband? Go to the entrance */}
      <Route path="/login" element={<Login />} />
      <Route path="/signup" element={<Signup />} />
      
      {/* Have a wristband? Welcome to the dining room */}
      <Route path="/" element={<Generator />} />
    </Routes>
  );
}
```

**Metaphor:** `Routes` are like different rooms in the restaurant:
- `/login` = Entrance
- `/signup` = Membership desk  
- `/` = Main dining room (only for members)

### Generator.jsx: The Main Dining Room

This is where the magic happens! Let's break it down:

```jsx
// STATE = What's currently on your table
const [text, setText] = useState('');           // Your order notepad
const [selectedVoice, setSelectedVoice] = useState('nova');  // Which chef
const [loading, setLoading] = useState(false);  // Is food being prepared?
const [audioUrl, setAudioUrl] = useState(null); // Your delivered dish

// THE ORDER BUTTON
const handleGenerate = async () => {
  setLoading(true);  // "Your order is being prepared..."
  
  // Call the waiter (API)
  const blob = await generateSpeech(text, selectedVoice, token);
  
  // Food arrived!
  setAudioUrl(URL.createObjectURL(blob));
  setLoading(false);
};
```

**Metaphor:** 
- `useState` = Different items on your dining table
- `loading` = The little buzzer that lights up when your food is ready
- `audioUrl` = Your plate of food, ready to eat (or download)

---

## 🔊 OpenAI TTS: The Master Chef

OpenAI's Text-to-Speech API is like a **master impressionist** who can speak in 6 different voices:

| Voice | Character | Good For |
|-------|-----------|----------|
| **Alloy** | The News Anchor | Neutral narration |
| **Echo** | The Podcast Host | Clear explanations |
| **Fable** | The British Storyteller | Audiobooks |
| **Onyx** | The Movie Trailer Guy | Dramatic content |
| **Nova** | The Friendly Teacher | Warm, approachable |
| **Shimmer** | The Meditation Guide | Soft, calming |

### How the Kitchen Works

```
┌─────────────────────────────────────────────────────────────────┐
│                     OPENAI'S KITCHEN                            │
├─────────────────────────────────────────────────────────────────┤
│                                                                 │
│   ORDER COMES IN:                                               │
│   ┌────────────────────────────────────┐                        │
│   │ text: "Hello, welcome to the app"  │                        │
│   │ voice: "nova"                      │                        │
│   │ model: "tts-1"                     │                        │
│   └────────────────────────────────────┘                        │
│                        │                                        │
│                        ▼                                        │
│   🤖 AI PROCESSES:                                              │
│   - Understands the text                                        │
│   - Figures out pronunciation                                   │
│   - Generates waveforms                                         │
│   - Encodes as MP3                                              │
│                        │                                        │
│                        ▼                                        │
│   OUTPUT:                                                       │
│   ┌────────────────────────────────────┐                        │
│   │ 🎵 MP3 Audio File (binary data)    │                        │
│   │    ~50KB for a short sentence      │                        │
│   └────────────────────────────────────┘                        │
│                                                                 │
└─────────────────────────────────────────────────────────────────┘
```

---

## 🗄️ Supabase: The Membership Database

**Metaphor:** Supabase is like a **gym's membership system**.

It handles:
1. **Signing people up** (storing email + encrypted password)
2. **Checking credentials** (when people log in)
3. **Issuing access passes** (JWT tokens)

We don't need to build any of this ourselves – Supabase handles it all!

```
┌─────────────────────────────────────────────────────────────────┐
│                      SUPABASE                                   │
├─────────────────────────────────────────────────────────────────┤
│                                                                 │
│   USERS TABLE (automatic)                                       │
│   ┌──────────────────────────────────────────────────┐          │
│   │ id          │ email              │ created_at    │          │
│   ├─────────────┼────────────────────┼───────────────┤          │
│   │ abc-123     │ alice@email.com    │ 2024-01-10    │          │
│   │ def-456     │ bob@email.com      │ 2024-01-11    │          │
│   └──────────────────────────────────────────────────┘          │
│                                                                 │
│   + Password hashing (you never see raw passwords)              │
│   + Session management                                          │
│   + Token generation & validation                               │
│                                                                 │
└─────────────────────────────────────────────────────────────────┘
```

---

## 🔐 Tokens Explained: The Movie Ticket

**Metaphor:** A JWT token is like a **movie ticket with your photo printed on it**.

```
┌─────────────────────────────────────────────────────────────────┐
│                    YOUR ACCESS TOKEN                            │
├─────────────────────────────────────────────────────────────────┤
│                                                                 │
│   🎟️ MOVIE TICKET                                               │
│   ┌──────────────────────────────────────────────────┐          │
│   │  Movie: VoiceForge                               │          │
│   │  Seat: User abc-123                              │          │
│   │  Valid Until: 2024-01-15 10:00 PM                │          │
│   │  Photo: [encoded user data]                      │          │
│   │                                                  │          │
│   │  🔒 Tamper-proof seal (signature)                │          │
│   └──────────────────────────────────────────────────┘          │
│                                                                 │
│   The signature is created using a secret key only              │
│   the server knows. If anyone tries to modify the               │
│   ticket, the signature won't match = FAKE TICKET!              │
│                                                                 │
└─────────────────────────────────────────────────────────────────┘
```

In code, it looks like this:
```
eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VyX2lkIjoiYWJjMTIzIn0.signature
    ^                                      ^                          ^
    |                                      |                          |
  Header                                Payload                  Signature
  (encoding info)                    (your data)              (proof it's real)
```

---

## 📡 Data Flow: Complete Journey

Let's trace what happens when you click "Generate Speech":

```
┌─────────────────────────────────────────────────────────────────┐
│ STEP 1: YOU CLICK THE BUTTON                                    │
│ Generator.jsx → handleGenerate()                                │
│ "I want to hear 'Hello world' in Nova's voice"                  │
└────────────────────────┬────────────────────────────────────────┘
                         │
                         ▼
┌─────────────────────────────────────────────────────────────────┐
│ STEP 2: FRONTEND SENDS REQUEST                                  │
│ api.js → generateSpeech(text, voice, token)                     │
│ Packages your order with your wristband (token)                 │
└────────────────────────┬────────────────────────────────────────┘
                         │
                         ▼
┌─────────────────────────────────────────────────────────────────┐
│ STEP 3: REQUEST TRAVELS OVER INTERNET                           │
│ HTTP POST to localhost:3001/api/tts/generate                    │
│ (In production: your-app.railway.app/api/tts/generate)          │
└────────────────────────┬────────────────────────────────────────┘
                         │
                         ▼
┌─────────────────────────────────────────────────────────────────┐
│ STEP 4: BACKEND RECEIVES REQUEST                                │
│ server.js catches the POST request                              │
│ "Hmm, someone wants to generate speech..."                      │
└────────────────────────┬────────────────────────────────────────┘
                         │
                         ▼
┌─────────────────────────────────────────────────────────────────┐
│ STEP 5: AUTH MIDDLEWARE CHECKS TOKEN                            │
│ authMiddleware() runs BEFORE the main handler                   │
│ "Let me verify this wristband with Supabase..."                 │
│ ✓ Valid! Attach user info to request, call next()               │
└────────────────────────┬────────────────────────────────────────┘
                         │
                         ▼
┌─────────────────────────────────────────────────────────────────┐
│ STEP 6: MAIN HANDLER RUNS                                       │
│ Extracts text and voice from request body                       │
│ Validates: text exists? voice is valid?                         │
└────────────────────────┬────────────────────────────────────────┘
                         │
                         ▼
┌─────────────────────────────────────────────────────────────────┐
│ STEP 7: CALL OPENAI                                             │
│ openai.audio.speech.create({ model, voice, input })             │
│ "Hey OpenAI, make this text into audio please"                  │
│ ⏳ Wait 1-3 seconds for AI to generate...                       │
└────────────────────────┬────────────────────────────────────────┘
                         │
                         ▼
┌─────────────────────────────────────────────────────────────────┐
│ STEP 8: OPENAI RESPONDS                                         │
│ Returns raw audio data (MP3 bytes)                              │
│ "Here's your audio! 🎵"                                          │
└────────────────────────┬────────────────────────────────────────┘
                         │
                         ▼
┌─────────────────────────────────────────────────────────────────┐
│ STEP 9: BACKEND SENDS RESPONSE                                  │
│ Converts to buffer, sets Content-Type: audio/mpeg               │
│ Sends the MP3 bytes back to frontend                            │
└────────────────────────┬────────────────────────────────────────┘
                         │
                         ▼
┌─────────────────────────────────────────────────────────────────┐
│ STEP 10: FRONTEND RECEIVES AUDIO                                │
│ api.js converts response to Blob (binary data)                  │
│ Creates a temporary URL for the browser to play                 │
└────────────────────────┬────────────────────────────────────────┘
                         │
                         ▼
┌─────────────────────────────────────────────────────────────────┐
│ STEP 11: UI UPDATES                                             │
│ Generator.jsx sets audioUrl, shows success section              │
│ <audio> element can now play the audio!                         │
│ Download button links to the same blob                          │
└─────────────────────────────────────────────────────────────────┘

🎉 Total time: ~2-5 seconds
```

---

## 🎨 CSS: The Restaurant's Decor

The `index.css` file defines how everything looks. It uses **CSS Variables** which are like a paint palette:

```css
:root {
  --bg-primary: #0a0e1a;    /* Main wall color (dark navy) */
  --primary: #a855f7;        /* Accent color (purple) */
  --text-primary: #f8fafc;   /* Main text color (white) */
}
```

**Metaphor:** Instead of writing "navy blue" 100 times, we write it once and give it a nickname. Then we use the nickname everywhere. Want to change the whole restaurant's color? Change ONE line!

---

## 🧪 Testing the App Manually

Here's how to verify everything works:

### 1. Check the Backend is Running
```bash
curl http://localhost:3001/api/health
# Should return: {"status":"ok","timestamp":"..."}
```

### 2. Check Voices Endpoint
```bash
curl http://localhost:3001/api/tts/voices
# Should return: list of 6 voices
```

### 3. Test Authentication (requires valid Supabase setup)
```bash
# This will fail without auth - that's correct!
curl -X POST http://localhost:3001/api/tts/generate \
  -H "Content-Type: application/json" \
  -d '{"text":"Hello","voice":"nova"}'
# Should return: {"error":"Missing or invalid authorization header"}
```

---

## 🔧 Common Issues & Fixes

| Problem | Likely Cause | Fix |
|---------|--------------|-----|
| "Missing authorization header" | No token sent | Make sure you're logged in |
| "Invalid or expired token" | Token expired | Log out and log back in |
| "Failed to generate speech" | OpenAI API issue | Check your API key |
| CORS error | Backend not running | Start backend with `npm run dev` |
| Blank page | Frontend build error | Check browser console for errors |

---

## 📖 Glossary

| Term | Plain English |
|------|---------------|
| **API** | A waiter that takes your order (request) and brings food (response) |
| **Endpoint** | A specific item on the menu you can order |
| **Token** | Your VIP wristband that proves who you are |
| **Middleware** | The bouncer who checks everyone before they can order |
| **Blob** | A chunk of binary data (like an audio file) |
| **State** | What's currently on your table (current values in the app) |
| **Props** | Information passed from parent to child (like a note from host to waiter) |
| **Async/Await** | "Wait here while I go get that for you" |
| **CORS** | Security guard that decides which websites can talk to your server |

---

## 🚀 Next Steps for Learning

1. **Add console.log statements** in server.js to see what's happening
2. **Use browser DevTools** → Network tab to watch requests fly
3. **Break something intentionally** and learn from the error message
4. **Read the OpenAI TTS docs** to learn about other options (speed, quality)

---

Welcome to the team! Don't be afraid to break things – that's how we learn. 🎉

