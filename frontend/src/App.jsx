import { Routes, Route, Navigate } from 'react-router-dom'
import { useState, useEffect } from 'react'
import { supabase } from './lib/supabase'
import Login from './pages/Login'
import Signup from './pages/Signup'
import Generator from './pages/Generator'

function App() {
  const [session, setSession] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // Get initial session
    supabase.auth.getSession().then(({ data: { session } }) => {
      setSession(session)
      setLoading(false)
    })

    // Listen for auth changes
    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      setSession(session)
    })

    return () => subscription.unsubscribe()
  }, [])

  if (loading) {
    return (
      <div className="loading-screen">
        <div className="loading-spinner"></div>
        <p>Loading VoiceForge...</p>
      </div>
    )
  }

  return (
    <Routes>
      <Route 
        path="/login" 
        element={session ? <Navigate to="/" /> : <Login />} 
      />
      <Route 
        path="/signup" 
        element={session ? <Navigate to="/" /> : <Signup />} 
      />
      <Route 
        path="/" 
        element={session ? <Generator session={session} /> : <Navigate to="/login" />} 
      />
    </Routes>
  )
}

export default App

