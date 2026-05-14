'use client'

import { useState, FormEvent } from 'react'
import { InputSection } from './input-section'
import { TechnicalSidebar } from './technical-sidebar'
import { ResponseDisplay } from './response-display'

export function YappingStation({ onLogout }: { onLogout: () => void }) {
  const [input, setInput] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const [response, setResponse] = useState<string | null>(null)
  const [refreshTrigger, setRefreshTrigger] = useState(0)

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    if (!input.trim()) return

    setIsLoading(true)
    try {
      const token = localStorage.getItem('yap_token')
      const API_BASE_URL = (process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3000').replace(/\/+$/, '')
      const res = await fetch(`${API_BASE_URL}/api/generate`, {
        method: 'POST',
        headers: { 
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({ prompt: input }),
      })
      if (res.ok) {
        const data = await res.json()
        setResponse(data.data || JSON.stringify(data, null, 2))
        setRefreshTrigger(prev => prev + 1)
      }
    } catch (error) {
      console.error('Error submitting:', error)
      setResponse('Error processing your request. Please try again.')
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-white text-black font-mono flex">
      {/* Left Column with vertical stripes */}
      <div className="flex flex-1">
        {/* Vertical Stripes */}
        <div className="w-12 flex gap-2 items-stretch pt-8 pl-3 pb-8">
          <div className="w-1 bg-black"></div>
          <div className="w-1 bg-black"></div>
          <div className="w-1 bg-black"></div>
          <div className="w-1 bg-black"></div>
        </div>

        {/* Main Content Area */}
        <div className="flex-1 px-8 py-12 border-r border-black">
          <div className="mb-12 flex justify-between items-start">
            <h1 className="text-7xl font-bold tracking-tight leading-tight mb-8">
              YAPPING<br />
              STATION
            </h1>
            <button
              onClick={onLogout}
              className="px-4 py-2 border border-black text-black text-xs uppercase font-bold tracking-wider hover:bg-black hover:text-white transition-colors"
            >
              LOGOUT
            </button>
          </div>
          <div className="mb-12">
            <div className="h-px bg-black w-full"></div>
          </div>

          {/* Input Section */}
          {!response ? (
            <InputSection
              input={input}
              setInput={setInput}
              onSubmit={handleSubmit}
              isLoading={isLoading}
            />
          ) : null}

          {/* Response Section */}
          {response && (
            <div className="space-y-8">
              <div className="py-6 border-t border-b border-black">
                <div className="text-xs uppercase tracking-wider text-gray-600 mb-6">
                  LINKEDIN INSIGHT OUTPUT
                </div>
                <ResponseDisplay content={response} />
              </div>
              <button
                onClick={() => {
                  setResponse(null)
                  setInput('')
                }}
                className="px-8 py-3 border border-black text-black text-sm uppercase font-bold tracking-wider hover:bg-black hover:text-white transition-colors"
              >
                GENERATE NEW INSIGHT
              </button>
            </div>
          )}

          {/* Footer */}
          <div className="mt-16 pt-8 border-t border-black">
            <p className="text-xs leading-relaxed text-gray-600">
              TRANSFORMING HUMILIATION INTO OPTIMIZED GROWTH VECTORS SINCE 2024.
            </p>
          </div>
        </div>
      </div>

      {/* Right Sidebar - Technical */}
      <TechnicalSidebar refreshTrigger={refreshTrigger} />
    </div>
  )
}
