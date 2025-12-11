import { useState, useRef } from 'react'
import { supabase } from '../lib/supabase'
import { generateSpeech } from '../lib/api'

const VOICES = [
  { id: 'alloy', name: 'Alloy', description: 'Neutral, balanced' },
  { id: 'echo', name: 'Echo', description: 'Male, clear' },
  { id: 'fable', name: 'Fable', description: 'British, expressive' },
  { id: 'onyx', name: 'Onyx', description: 'Deep, authoritative' },
  { id: 'nova', name: 'Nova', description: 'Female, warm' },
  { id: 'shimmer', name: 'Shimmer', description: 'Soft, gentle' },
]

const MAX_CHARS = 4096

export default function Generator({ session }) {
  const [text, setText] = useState('')
  const [selectedVoice, setSelectedVoice] = useState('nova')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [audioUrl, setAudioUrl] = useState(null)
  const [audioBlob, setAudioBlob] = useState(null)
  const audioRef = useRef(null)

  const handleLogout = async () => {
    await supabase.auth.signOut()
  }

  const handleGenerate = async () => {
    if (!text.trim()) {
      setError('Please enter some text to convert')
      return
    }

    if (text.length > MAX_CHARS) {
      setError(`Text must be ${MAX_CHARS} characters or less`)
      return
    }

    setError('')
    setLoading(true)
    setAudioUrl(null)

    try {
      const blob = await generateSpeech(text, selectedVoice, session.access_token)
      const url = URL.createObjectURL(blob)
      setAudioBlob(blob)
      setAudioUrl(url)
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  const handleDownload = () => {
    if (!audioBlob) return
    
    const timestamp = new Date().toISOString().split('T')[0]
    const filename = `voiceforge_${selectedVoice}_${timestamp}.mp3`
    
    const link = document.createElement('a')
    link.href = URL.createObjectURL(audioBlob)
    link.download = filename
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
  }

  const handleNewGeneration = () => {
    setAudioUrl(null)
    setAudioBlob(null)
    setText('')
    setError('')
  }

  const charCount = text.length
  const charCountClass = charCount > MAX_CHARS ? 'error' : charCount > MAX_CHARS * 0.9 ? 'warning' : ''

  return (
    <div className="generator-container">
      <header className="generator-header">
        <div className="header-logo">
          <span>🔊</span>
          <span>VoiceForge</span>
        </div>
        <div className="header-user">
          <span className="user-email">{session.user.email}</span>
          <button onClick={handleLogout} className="btn btn-logout">
            Log out
          </button>
        </div>
      </header>

      <main className="generator-main">
        <div className="generator-title">
          <h1>Transform your text into speech</h1>
          <p>Enter your text, choose a voice, and generate natural AI audio</p>
        </div>

        <div className="text-input-section">
          <div className="textarea-wrapper">
            <textarea
              className="text-input"
              placeholder="Enter the text you want to convert to speech...

Try something like: 'Hello! Welcome to VoiceForge, where your words come to life with the power of AI.'"
              value={text}
              onChange={(e) => setText(e.target.value)}
              disabled={loading}
            />
          </div>
          <div className={`char-counter ${charCountClass}`}>
            {charCount.toLocaleString()} / {MAX_CHARS.toLocaleString()}
          </div>
        </div>

        <div className="voice-section">
          <h3>Choose a voice</h3>
          <div className="voice-grid">
            {VOICES.map((voice) => (
              <div
                key={voice.id}
                className={`voice-card ${selectedVoice === voice.id ? 'selected' : ''}`}
                onClick={() => !loading && setSelectedVoice(voice.id)}
              >
                <div className="voice-name">{voice.name}</div>
                <div className="voice-desc">{voice.description}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="generate-section">
          <button
            className={`btn btn-generate ${loading ? 'loading' : ''}`}
            onClick={handleGenerate}
            disabled={loading || !text.trim() || text.length > MAX_CHARS}
          >
            {loading ? 'Generating...' : '🎙️ Generate Speech'}
          </button>
        </div>

        {error && <div className="generator-error">{error}</div>}

        {audioUrl && (
          <div className="success-section">
            <div className="success-header">
              <span>✓</span>
              <span>Audio generated successfully!</span>
            </div>
            
            <audio
              ref={audioRef}
              className="audio-player"
              controls
              src={audioUrl}
            />

            <div className="success-actions">
              <button className="btn btn-download" onClick={handleDownload}>
                ⬇ Download MP3
              </button>
              <button className="btn btn-new" onClick={handleNewGeneration}>
                ↺ Generate New
              </button>
            </div>
          </div>
        )}
      </main>
    </div>
  )
}

