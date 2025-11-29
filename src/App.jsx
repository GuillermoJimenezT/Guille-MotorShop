import { useState, useEffect } from 'react'
import { BrowserRouter, Routes, Route, Link, Navigate } from 'react-router-dom'
import { Bike, ShoppingBag, LayoutDashboard, LogOut } from 'lucide-react'
import { supabase } from './supabaseClient'

import Home from './Home'
import Panel from './Panel'
import MotoDetail from './MotoDetail'
import Login from './Login'
import './App.css'

const ProtectedRoute = ({ session, children }) => {
  if (!session) {
    return <Navigate to="/login" replace />
  }
  return children
}

function App() {
  const [session, setSession] = useState(null)
  const [loadingSession, setLoadingSession] = useState(true) 

  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      setSession(session)
      setLoadingSession(false)
    })

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      setSession(session)
    })

    return () => subscription.unsubscribe()
  }, [])

  const handleLogout = async () => {
    await supabase.auth.signOut()
  }

  if (loadingSession) return null 

  return (
    <BrowserRouter>
      <nav className="navbar">
        <div className="brand">
          <Bike size={32} color="#ffffff" />
          <h1>Guille MotorShop</h1>
        </div>
        <div className="links">
          <Link to="/" className="nav-link">
            <ShoppingBag size={18} /> Tienda
          </Link>
          
          {session ? (
            <>
              <Link to="/panel" className="nav-link">
                <LayoutDashboard size={18} /> Panel Admin
              </Link>
              <button 
                onClick={handleLogout} 
                className="nav-link" 
                style={{ background: 'none', border: 'none', cursor: 'pointer', fontSize: '1rem' }}
              >
                <LogOut size={18} /> Salir
              </button>
            </>
          ) : (
            <Link to="/login" className="nav-link">
              Acceso Admin
            </Link>
          )}
        </div>
      </nav>

      <div className="container">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/moto/:id" element={<MotoDetail />} />
          <Route path="/login" element={<Login />} />
          
          <Route 
            path="/panel" 
            element={
              <ProtectedRoute session={session}>
                <Panel />
              </ProtectedRoute>
            } 
          />
        </Routes>
      </div>
    </BrowserRouter>
  )
}

export default App