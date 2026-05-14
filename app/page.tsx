'use client'

import { useState, useEffect } from 'react'
import { YappingStation } from '@/components/yapping-station'
import { AuthScreen } from '@/components/auth-screen'

export default function Home() {
  // null = still checking localStorage, true = authed, false = not authed
  const [isAuthenticated, setIsAuthenticated] = useState<boolean | null>(null)

  useEffect(() => {
    const token = localStorage.getItem('yap_token')
    setIsAuthenticated(!!token)
  }, [])

  // Avoid flash before we know auth state
  if (isAuthenticated === null) return null

  if (!isAuthenticated) {
    return (
      <AuthScreen
        onLoginSuccess={() => setIsAuthenticated(true)}
      />
    )
  }

  const handleLogout = () => {
    localStorage.removeItem('yap_token')
    setIsAuthenticated(false)
  }

  return <YappingStation onLogout={handleLogout} />
}
