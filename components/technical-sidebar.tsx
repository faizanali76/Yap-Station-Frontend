'use client'

import { useState, useEffect } from 'react'
import { ResponseDisplay } from './response-display'

interface HistoryItem {
  id?: string;
  original_post: string;
  yap_post: string;
  created_at: string;
}

export function TechnicalSidebar({ refreshTrigger = 0 }: { refreshTrigger?: number }) {
  const [history, setHistory] = useState<HistoryItem[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [selectedPost, setSelectedPost] = useState<HistoryItem | null>(null)

  useEffect(() => {
    const fetchHistory = async () => {
      try {
        const token = localStorage.getItem('yap_token')
        if (!token) return

        setIsLoading(true)
        const API_BASE_URL = (process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3000').replace(/\/+$/, '')
        const res = await fetch(`${API_BASE_URL}/api/history`, {
          headers: {
            'Authorization': `Bearer ${token}`
          }
        })
        const data = await res.json()
        if (data.success) {
          setHistory(data.data)
        }
      } catch (error) {
        console.error('Error fetching history:', error)
      } finally {
        setIsLoading(false)
      }
    }

    fetchHistory()
  }, [refreshTrigger])

  return (
    <div className="w-80 bg-black text-white flex flex-col py-8 px-6 font-mono text-xs overflow-y-auto h-[100dvh] shrink-0 custom-scrollbar border-l border-gray-800 sticky top-0">
      {/* Header */}
      <div className="flex justify-between items-center mb-8 pb-6 border-b border-gray-700 shrink-0">
        <div className="text-gray-400 tracking-wider">HISTORY_LOG_001</div>
        <button className="text-gray-400 hover:text-white transition-colors">✕</button>
      </div>

      {/* Status */}
      <div className="mb-8 pb-6 border-b border-gray-700 shrink-0">
        <div className="text-gray-500 mb-2">DATABASE_STATUS</div>
        <div className="text-white font-bold">
          {isLoading ? 'SYNCING...' : 'ONLINE'}
        </div>
      </div>

      {/* History List */}
      <div className="flex-1 overflow-y-auto pr-2">
        <div className="text-gray-500 mb-4 tracking-wider sticky top-0 bg-black py-2">PAST_TRANSMISSIONS</div>
        
        {isLoading && history.length === 0 ? (
          <div className="text-gray-400 animate-pulse">Awaiting data stream...</div>
        ) : history.length === 0 ? (
          <div className="text-gray-400">No transmissions found.</div>
        ) : (
          <div className="space-y-4">
            {history.map((item, i) => (
              <div 
                key={item.id || i} 
                onClick={() => setSelectedPost(item)}
                className="border border-gray-700 p-4 hover:border-gray-400 transition-colors bg-gray-900/30 group cursor-pointer"
              >
                <div className="text-gray-500 mb-3 text-[10px] uppercase tracking-widest border-b border-gray-800 pb-2">
                  {new Date(item.created_at).toLocaleDateString()} / {new Date(item.created_at).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                </div>
                <div className="text-gray-400 text-[10px] uppercase tracking-widest mb-1">
                  INPUT
                </div>
                <div className="text-gray-300 line-clamp-2 mb-4 pl-2 border-l border-gray-600 italic">
                  {item.original_post}
                </div>
                <div className="text-gray-400 text-[10px] uppercase tracking-widest mb-1">
                  OUTPUT
                </div>
                <div className="text-white font-bold line-clamp-3 pl-2 border-l border-white group-hover:text-gray-200 transition-colors">
                  {item.yap_post.replace(/\*\*|\*|_|`/g, '')}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
      
      {/* Footer info */}
      <div className="mt-8 pt-6 border-t border-gray-700 shrink-0">
        <div className="text-gray-500 mb-2">LOCATION</div>
        <div className="text-white font-bold">SILICON_VALLEY_CLOUD</div>
      </div>

      {/* Modal Popup for Selected Post */}
      {selectedPost && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4 md:p-8">
          <div className="bg-white text-black w-full max-w-4xl max-h-[90vh] flex flex-col font-mono relative border-2 border-black shadow-2xl">
            {/* Modal Header */}
            <div className="flex justify-between items-center p-6 border-b-2 border-black bg-gray-50">
              <div className="text-xs uppercase tracking-wider font-bold">
                ARCHIVED_TRANSMISSION // {new Date(selectedPost.created_at).toLocaleDateString()}
              </div>
              <button 
                onClick={() => setSelectedPost(null)}
                className="text-gray-500 hover:text-black font-bold text-xl leading-none transition-colors px-2"
              >
                ✕
              </button>
            </div>
            
            {/* Modal Body */}
            <div className="p-8 overflow-y-auto custom-scrollbar flex-1 bg-white">
              <div className="mb-12">
                <div className="text-xs uppercase tracking-wider text-gray-500 mb-4 border-b border-black pb-2 font-bold">
                  INPUT / GROUND TRUTH
                </div>
                <div className="text-xl font-light italic text-gray-800 leading-relaxed pl-4 border-l-4 border-gray-200">
                  "{selectedPost.original_post}"
                </div>
              </div>
              
              <div>
                <div className="text-xs uppercase tracking-wider text-gray-500 mb-6 border-b border-black pb-2 font-bold">
                  OUTPUT / GENERATED INSIGHT
                </div>
                {/* We can re-use the same ResponseDisplay to render the formatted markdown! */}
                <ResponseDisplay content={selectedPost.yap_post} />
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
