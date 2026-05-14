'use client'

import { FormEvent } from 'react'

interface InputSectionProps {
  input: string
  setInput: (value: string) => void
  onSubmit: (e: FormEvent<HTMLFormElement>) => void
  isLoading: boolean
}

export function InputSection({
  input,
  setInput,
  onSubmit,
  isLoading,
}: InputSectionProps) {
  return (
    <form onSubmit={onSubmit} className="space-y-8">
      {/* Label */}
      <div className="text-xs uppercase tracking-wider text-gray-600">
        INPUT BASE NARRATIVE / GROUND TRUTH
      </div>

      {/* Textarea */}
      <div className="relative">
        <textarea
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="e.g. I got fired from a cashier Job at KFC"
          className="w-full px-0 py-4 bg-white text-xl border-0 border-b border-gray-300 focus:border-black focus:outline-none resize-none font-light text-gray-400 placeholder:text-gray-300 transition-colors"
          rows={3}
        />
      </div>

      {/* Configuration Section */}
      <div className="space-y-4 py-6 border-t border-b border-gray-200">
        <div className="space-y-2">
          <div className="text-xs uppercase tracking-wider text-gray-600">
            MODE
          </div>
          <div className="text-sm text-gray-800">AGGRESSIVE SYNERGY</div>
        </div>
        <div className="space-y-2">
          <div className="text-xs uppercase tracking-wider text-gray-600">
            TONE
          </div>
          <div className="text-sm text-gray-800">SELF-CONGRATULATORY</div>
        </div>
      </div>

      {/* Submit Button */}
      <div className="flex justify-end">
        <button
          type="submit"
          disabled={isLoading || !input.trim()}
          className="px-12 py-4 bg-black text-white text-sm uppercase font-bold tracking-wider hover:bg-gray-900 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
        >
          {isLoading ? 'CONVERTING...' : 'CONVERT TO LINKEDIN INSIGHT'}
        </button>
      </div>
    </form>
  )
}
