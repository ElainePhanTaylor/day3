require('dotenv').config();
const express = require('express');
const cors = require('cors');
const { createClient } = require('@supabase/supabase-js');
const OpenAI = require('openai');

const app = express();
const PORT = process.env.PORT || 3001;

// Initialize OpenAI
const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

// Initialize Supabase
const supabase = createClient(
  process.env.SUPABASE_URL,
  process.env.SUPABASE_ANON_KEY
);

// Middleware
app.use(cors());
app.use(express.json());

// Auth middleware - verifies Supabase JWT
const authMiddleware = async (req, res, next) => {
  const authHeader = req.headers.authorization;
  
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return res.status(401).json({ error: 'Missing or invalid authorization header' });
  }

  const token = authHeader.split(' ')[1];

  try {
    const { data: { user }, error } = await supabase.auth.getUser(token);
    
    if (error || !user) {
      return res.status(401).json({ error: 'Invalid or expired token' });
    }

    req.user = user;
    next();
  } catch (error) {
    return res.status(401).json({ error: 'Authentication failed' });
  }
};

// ===================
// AUTH ROUTES
// ===================

// Sign up
app.post('/api/auth/signup', async (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({ error: 'Email and password are required' });
  }

  if (password.length < 6) {
    return res.status(400).json({ error: 'Password must be at least 6 characters' });
  }

  try {
    const { data, error } = await supabase.auth.signUp({
      email,
      password,
    });

    if (error) {
      return res.status(400).json({ error: error.message });
    }

    res.json({
      message: 'Account created successfully',
      user: data.user,
      session: data.session,
    });
  } catch (error) {
    res.status(500).json({ error: 'Failed to create account' });
  }
});

// Login
app.post('/api/auth/login', async (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({ error: 'Email and password are required' });
  }

  try {
    const { data, error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    if (error) {
      return res.status(401).json({ error: error.message });
    }

    res.json({
      message: 'Login successful',
      user: data.user,
      session: data.session,
    });
  } catch (error) {
    res.status(500).json({ error: 'Login failed' });
  }
});

// Get current user
app.get('/api/auth/me', authMiddleware, (req, res) => {
  res.json({ user: req.user });
});

// ===================
// TTS ROUTES
// ===================

// Available voices
const VOICES = ['alloy', 'echo', 'fable', 'onyx', 'nova', 'shimmer'];

// Generate speech - THE MAGIC ENDPOINT ✨
app.post('/api/tts/generate', authMiddleware, async (req, res) => {
  const { text, voice } = req.body;

  // Validation
  if (!text || text.trim().length === 0) {
    return res.status(400).json({ error: 'Text is required' });
  }

  if (text.length > 4096) {
    return res.status(400).json({ error: 'Text must be 4096 characters or less' });
  }

  if (!voice || !VOICES.includes(voice)) {
    return res.status(400).json({ 
      error: `Invalid voice. Choose from: ${VOICES.join(', ')}` 
    });
  }

  try {
    console.log(`🎙️ Generating speech for user ${req.user.email} with voice: ${voice}`);
    
    // Call OpenAI TTS API
    const mp3Response = await openai.audio.speech.create({
      model: 'tts-1',
      voice: voice,
      input: text,
    });

    // Convert to buffer
    const buffer = Buffer.from(await mp3Response.arrayBuffer());

    // Set headers for audio download
    const timestamp = new Date().toISOString().split('T')[0];
    const filename = `voiceforge_${voice}_${timestamp}.mp3`;
    
    res.set({
      'Content-Type': 'audio/mpeg',
      'Content-Disposition': `attachment; filename="${filename}"`,
      'Content-Length': buffer.length,
    });

    console.log(`✅ Audio generated successfully (${buffer.length} bytes)`);
    
    res.send(buffer);
  } catch (error) {
    console.error('❌ TTS Error:', error.message);
    
    if (error.code === 'insufficient_quota') {
      return res.status(402).json({ error: 'OpenAI API quota exceeded' });
    }
    
    res.status(500).json({ error: 'Failed to generate speech. Please try again.' });
  }
});

// Get available voices
app.get('/api/tts/voices', (req, res) => {
  const voiceDetails = [
    { id: 'alloy', name: 'Alloy', description: 'Neutral, balanced' },
    { id: 'echo', name: 'Echo', description: 'Male, clear' },
    { id: 'fable', name: 'Fable', description: 'British, expressive' },
    { id: 'onyx', name: 'Onyx', description: 'Deep, authoritative' },
    { id: 'nova', name: 'Nova', description: 'Female, warm' },
    { id: 'shimmer', name: 'Shimmer', description: 'Soft, gentle' },
  ];
  res.json(voiceDetails);
});

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

// Start server
app.listen(PORT, () => {
  console.log(`
  🔊 VoiceForge API Server
  ========================
  🚀 Running on http://localhost:${PORT}
  
  Endpoints:
  - POST /api/auth/signup    - Create account
  - POST /api/auth/login     - Login
  - GET  /api/auth/me        - Get current user
  - POST /api/tts/generate   - Generate speech (auth required)
  - GET  /api/tts/voices     - List available voices
  - GET  /api/health         - Health check
  `);
});

