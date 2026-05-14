'use client'

import { useState, FormEvent } from 'react'

interface AuthScreenProps {
  onLoginSuccess: () => void
}

export function AuthScreen({ onLoginSuccess }: AuthScreenProps) {
  const [isLogin, setIsLogin] = useState(true)
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState<string | null>(null)
  const [isLoading, setIsLoading] = useState(false)
  const [successMsg, setSuccessMsg] = useState<string | null>(null)
  const [showPassword, setShowPassword] = useState(false)

  const resetForm = () => {
    setEmail('')
    setPassword('')
    setError(null)
    setSuccessMsg(null)
  }

  const switchMode = (toLogin: boolean) => {
    resetForm()
    setIsLogin(toLogin)
  }

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setError(null)
    setSuccessMsg(null)

    // Basic client-side validation mirrors backend
    if (!email || !password) {
      setError('Email and password are required.')
      return
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(email)) {
      setError('Invalid email format.')
      return
    }
    if (password.length < 6) {
      setError('Password must be at least 6 characters.')
      return
    }

    setIsLoading(true)

    try {
      const API_BASE_URL = (process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3000').replace(/\/+$/, '')
      const endpoint = isLogin
        ? `${API_BASE_URL}/api/auth/login`
        : `${API_BASE_URL}/api/auth/register`

      const res = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      })

      let data;
      try {
        data = await res.json()
      } catch {
        data = { error: 'Invalid response from server.' }
      }

      if (!res.ok) {
        setError(data?.error || 'An unexpected error occurred.')
        return
      }

      if (isLogin) {
        // Save JWT token and notify parent
        localStorage.setItem('yap_token', data.token)
        onLoginSuccess()
      } else {
        // Registration success → switch to login
        setSuccessMsg('Account created. You may now sign in.')
        switchMode(true)
      }
    } catch {
      setError('Network error. Is the backend running?')
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-white text-black font-mono flex">
      {/* Left decorative vertical stripes */}
      <div className="w-12 flex gap-2 items-stretch pt-8 pl-3 pb-8 shrink-0">
        <div className="w-1 bg-black" />
        <div className="w-1 bg-black" />
        <div className="w-1 bg-black" />
        <div className="w-1 bg-black" />
      </div>

      {/* Main content */}
      <div className="flex-1 px-8 py-12 border-r border-black flex flex-col justify-between">
        {/* Header */}
        <div className="mb-12">
          <h1 className="text-7xl font-bold tracking-tight leading-tight mb-8">
            YAPPING<br />STATION
          </h1>
          <div className="h-px bg-black w-full" />
        </div>

        {/* Auth card — centred on larger screens */}
        <div className="flex-1 flex items-start">
          <div className="w-full max-w-md">
            {/* Mode label */}
            <div className="text-xs uppercase tracking-wider text-gray-600 mb-6">
              {isLogin ? 'SYSTEM ACCESS / SIGN IN' : 'NEW OPERATOR / CREATE ACCOUNT'}
            </div>

            {/* Toggle tabs */}
            <div className="flex border border-black mb-10">
              <button
                type="button"
                onClick={() => switchMode(true)}
                className={`flex-1 py-3 text-xs font-bold uppercase tracking-widest transition-colors
                  ${isLogin
                    ? 'bg-black text-white'
                    : 'bg-white text-black hover:bg-gray-100'}`}
              >
                Sign In
              </button>
              <button
                type="button"
                onClick={() => switchMode(false)}
                className={`flex-1 py-3 text-xs font-bold uppercase tracking-widest transition-colors border-l border-black
                  ${!isLogin
                    ? 'bg-black text-white'
                    : 'bg-white text-black hover:bg-gray-100'}`}
              >
                Create Account
              </button>
            </div>

            {/* Success banner */}
            {successMsg && (
              <div className="mb-6 border border-black px-4 py-3 text-xs uppercase tracking-wider bg-gray-100">
                ✓ {successMsg}
              </div>
            )}

            {/* Error banner */}
            {error && (
              <div className="mb-6 border-2 border-black px-4 py-3 text-xs uppercase tracking-wider text-red-600 bg-red-50">
                ✗ {error}
              </div>
            )}

            {/* Form */}
            <form onSubmit={handleSubmit} className="space-y-8" noValidate>
              {/* Email */}
              <div className="space-y-2">
                <label
                  htmlFor="auth-email"
                  className="block text-xs uppercase tracking-wider text-gray-600"
                >
                  Email Address
                </label>
                <input
                  id="auth-email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="operator@domain.com"
                  autoComplete="email"
                  className="w-full px-0 py-3 bg-white text-base border-0 border-b border-gray-300 focus:border-black focus:outline-none font-mono placeholder:text-gray-300 text-gray-800 transition-colors"
                />
              </div>

              {/* Password */}
              <div className="space-y-2">
                <label
                  htmlFor="auth-password"
                  className="block text-xs uppercase tracking-wider text-gray-600"
                >
                  Password
                </label>
                <div className="relative">
                  <input
                    id="auth-password"
                    type={showPassword ? 'text' : 'password'}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••"
                    autoComplete={isLogin ? 'current-password' : 'new-password'}
                    className="w-full px-0 py-3 bg-white text-base border-0 border-b border-gray-300 focus:border-black focus:outline-none font-mono placeholder:text-gray-300 text-gray-800 transition-colors pr-16"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-0 bottom-3 text-xs uppercase font-bold tracking-wider text-gray-400 hover:text-black transition-colors"
                  >
                    {showPassword ? '[HIDE]' : '[SHOW]'}
                  </button>
                </div>
                {!isLogin && (
                  <p className="text-xs text-gray-400 uppercase tracking-wider pt-1">
                    Min 6 characters
                  </p>
                )}
              </div>

              {/* Config strip — mirrors InputSection's MODE / TONE style */}
              <div className="space-y-4 py-6 border-t border-b border-gray-200">
                <div className="space-y-1">
                  <div className="text-xs uppercase tracking-wider text-gray-600">MODE</div>
                  <div className="text-sm text-gray-800">
                    {isLogin ? 'CREDENTIAL_VERIFICATION' : 'OPERATOR_ONBOARDING'}
                  </div>
                </div>
                <div className="space-y-1">
                  <div className="text-xs uppercase tracking-wider text-gray-600">PROTOCOL</div>
                  <div className="text-sm text-gray-800">JWT_BEARER_TOKEN</div>
                </div>
              </div>

              {/* Submit */}
              <div className="flex justify-end">
                <button
                  id="auth-submit-btn"
                  type="submit"
                  disabled={isLoading}
                  className="px-12 py-4 bg-black text-white text-sm uppercase font-bold tracking-wider hover:bg-gray-900 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                >
                  {isLoading
                    ? 'PROCESSING...'
                    : isLogin
                      ? 'ACCESS SYSTEM'
                      : 'INITIALIZE ACCOUNT'}
                </button>
              </div>
            </form>
          </div>
        </div>

        {/* Footer */}
        <div className="mt-16 pt-8 border-t border-black">
          <p className="text-xs leading-relaxed text-gray-600">
            TRANSFORMING HUMILIATION INTO OPTIMIZED GROWTH VECTORS SINCE 2024.
          </p>
        </div>
      </div>

      {/* Right sidebar — mirrors TechnicalSidebar aesthetic */}
      <div className="w-80 bg-black text-white flex flex-col py-8 px-6 font-mono text-xs shrink-0">
        {/* Header */}
        <div className="flex justify-between items-center mb-12 pb-6 border-b border-gray-700">
          <div className="text-gray-400 tracking-wider">AUTH_LOG_001</div>
          <div className="text-gray-600">✕</div>
        </div>

        {/* Log */}
        <div className="mb-12 pb-8 border-b border-gray-700">
          <div className="text-gray-500 leading-relaxed space-y-2">
            <div>Awaiting operator credentials.</div>
            <div>Grid is locked.</div>
          </div>
        </div>

        {/* Status fields */}
        <div className="mb-12 pb-8 border-b border-gray-700 space-y-6">
          <div>
            <div className="text-gray-500 mb-2">STATUS</div>
            <div className="text-white font-bold">
              {isLoading ? 'AUTHENTICATING' : 'AWAITING_INPUT'}
            </div>
          </div>
          <div>
            <div className="text-gray-500 mb-2">SECURITY</div>
            <div className="text-white font-bold">BCRYPT_256</div>
          </div>
          <div>
            <div className="text-gray-500 mb-2">SESSION</div>
            <div className="flex gap-2 flex-wrap">
              <span className="border border-white px-2 py-1 text-gray-300">JWT</span>
              <span className="border border-white px-2 py-1 text-gray-300">SUPABASE</span>
              <span className="border border-white px-2 py-1 text-gray-300">SECURE</span>
            </div>
          </div>
        </div>

        {/* Location */}
        <div className="space-y-2">
          <div className="text-gray-500 mb-2">LOCATION</div>
          <div className="text-white font-bold">SILICON_VALLEY_CLOUD</div>
        </div>
      </div>
    </div>
  )
}
