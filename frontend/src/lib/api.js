const API_BASE = '/api'

export async function generateSpeech(text, voice, accessToken) {
  const response = await fetch(`${API_BASE}/tts/generate`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${accessToken}`,
    },
    body: JSON.stringify({ text, voice }),
  })

  if (!response.ok) {
    const error = await response.json()
    throw new Error(error.error || 'Failed to generate speech')
  }

  // Return the audio blob
  return await response.blob()
}

export async function getVoices() {
  const response = await fetch(`${API_BASE}/tts/voices`)
  if (!response.ok) {
    throw new Error('Failed to fetch voices')
  }
  return await response.json()
}

