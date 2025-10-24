

import React, { useState, useEffect } from 'react'
import LoginSignup from './LoginSignup'
import Admin from './Admin'
import Patient from './Patient'
import Staff from './Staff'
import api from './services/api'
import SuperAdmin from './SuperAdmin'
function App() {
  const [currentView, setCurrentView] = useState('login')
  const [user, setUser] = useState(null)
  const [token, setToken] = useState(localStorage.getItem('token'))

  useEffect(() => {
    if (token) {
      const userData = JSON.parse(localStorage.getItem('user') || '{}')
      setUser(userData)
      redirectBasedOnRole(userData.role)
    }
  }, [token])

  const redirectBasedOnRole = (userRole) => {
    console.log('Redirecting user with role:', userRole)

    switch (userRole) {
      case 'company_admin':
        setCurrentView('admin')
        break
      case 'staff':
        setCurrentView('staff')
        break

   
      case 'patient':
        setCurrentView('patient')
        break
      case 'super_admin':
        setCurrentView('super_admin')
        break
      default:
        console.warn('Unknown role:', userRole)
        setCurrentView('patient')
    }
  }


  const handleLogin = (userData, authToken) => {
    console.log('Login successful, user role:', userData.role)

    setUser(userData)
    setToken(authToken)
    localStorage.setItem('token', authToken)
    localStorage.setItem('user', JSON.stringify(userData))

    redirectBasedOnRole(userData.role)
  }

  const handleLogout = () => {
    setUser(null)
    setToken(null)
    localStorage.removeItem('token')
    localStorage.removeItem('user')
    setCurrentView('login')
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {currentView === 'login' && <LoginSignup onLogin={handleLogin} />}
      {currentView === 'admin' && <Admin user={user} onLogout={handleLogout} />}
      {currentView === 'staff' && <Staff user={user} onLogout={handleLogout} />}
      {currentView === 'patient' && <Patient user={user} onLogout={handleLogout} />}
      {currentView === 'super_admin' && <SuperAdmin user={user} onLogout={handleLogout} />}
    </div>
  )
}

export default App