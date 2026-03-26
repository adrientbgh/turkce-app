'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { cn } from '@/lib/utils'

/**
 * Read-only session view — shared with students via /session/[lesson-id].
 * No login required. Subscribes to realtime updates via Supabase Realtime.
 */
export default function SessionPage({ params }: { params: { id: string } }) {
  const [content, setContent] = useState('')
  const [isLive, setIsLive] = useState(true)
  const [lastUpdated, setLastUpdated] = useState(new Date())

  // TODO: Replace with Supabase Realtime subscription when backend is wired
  // Example:
  //   const channel = supabase.channel(`lesson:${params.id}`)
  //     .on('postgres_changes', { event: 'UPDATE', schema: 'public', table: 'lessons', filter: `id=eq.${params.id}` },
  //       (payload) => { setContent(payload.new.content_json?.whiteboard ?? ''); setLastUpdated(new Date()) })
  //     .subscribe()
  //   return () => { supabase.removeChannel(channel) }
  useEffect(() => {
    // Placeholder: poll for demo purposes
    const id = setInterval(() => setLastUpdated(new Date()), 30_000)
    return () => clearInterval(id)
  }, [params.id])

  const formattedTime = lastUpdated.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })

  return (
    <div className="min-h-screen bg-concrete-50 flex flex-col">
      {/* Header */}
      <header className="h-12 bg-white border-b border-concrete-200 flex items-center px-6 gap-4 sticky top-0 z-10">
        <Link
          href="/"
          className="font-[family-name:var(--font-syne)] font-bold text-base text-concrete-900 hover:text-vermilion-500 transition-colors"
        >
          Türkçe
        </Link>
        <span className="text-concrete-300 font-mono">/</span>
        <span className="text-sm font-body text-concrete-700">Session view</span>

        <div className="flex items-center gap-2 ml-auto">
          {isLive ? (
            <span className="text-xs font-mono px-1.5 py-0.5 bg-[rgba(61,139,94,0.12)] text-[#3d8b5e]">
              LIVE
            </span>
          ) : (
            <span className="text-xs font-mono px-1.5 py-0.5 bg-concrete-100 text-concrete-600">
              ARCHIVED
            </span>
          )}
          <span className="text-xs font-mono text-concrete-400">
            Updated {formattedTime}
          </span>

          {/* Optional: log in to save progress */}
          <Link
            href="/"
            className="text-xs font-mono px-3 h-7 flex items-center border border-concrete-300 text-concrete-600 hover:bg-concrete-50 transition-colors"
          >
            Log in to save progress
          </Link>
        </div>
      </header>

      {/* Content */}
      <div className="flex flex-1 max-w-5xl mx-auto w-full px-8 py-10 gap-8">

        {/* Main whiteboard content */}
        <main className="flex-1 min-w-0">
          <div className="bg-white border border-concrete-100 px-10 py-8 min-h-[60vh]">
            {/* Sample section header */}
            <p className="text-xs font-mono uppercase tracking-[0.12em] text-concrete-500 border-b border-concrete-200 pb-2 mb-4">
              Introduction / Giriş
            </p>

            {/* Static sample content */}
            <div className="space-y-2 mb-6">
              <div className="pl-4 py-1.5 border-l-2 border-concrete-300">
                <p className="text-base text-concrete-900">
                  Merhaba! — Hello!{' '}
                  <span className="bg-mustard-100 text-mustard-800 border-b-2 border-mustard-400 px-0.5 font-medium">
                    merhaba
                  </span>{' '}
                  is the standard greeting.
                </p>
              </div>
              <div className="pl-4 py-1.5 border-l-2 border-concrete-300">
                <p className="text-base text-concrete-900">
                  Verb conjugation:{' '}
                  <span className="bg-bauhaus-100 text-bauhaus-800 font-mono text-sm px-0.5">-iyor</span>{' '}
                  is the present continuous suffix.
                </p>
              </div>
            </div>

            {/* Teacher's live notes */}
            {content ? (
              <div className="text-base text-concrete-900 whitespace-pre-wrap leading-relaxed">
                {content}
              </div>
            ) : (
              <div className="text-concrete-300 text-sm font-mono mt-8">
                {isLive
                  ? 'Waiting for teacher to write notes…'
                  : 'No notes for this session.'}
              </div>
            )}
          </div>
        </main>

        {/* Sidebar: vocab + grammar */}
        <aside className="w-64 shrink-0 space-y-4">
          {/* Vocabulary */}
          <div className="bg-white border border-concrete-100 p-4">
            <p className="text-xs font-mono uppercase tracking-[0.05em] text-concrete-400 mb-3">
              Vocabulary
            </p>
            <div className="space-y-2">
              {[
                { tr: 'merhaba', en: 'hello', cefr: 'A1' },
                { tr: 'günaydın', en: 'good morning', cefr: 'A1' },
                { tr: 'iyi günler', en: 'good day', cefr: 'A1' },
              ].map((w) => (
                <div key={w.tr} className="flex items-start justify-between gap-2">
                  <div>
                    <span className="text-sm font-medium bg-mustard-100 text-mustard-800 px-0.5">{w.tr}</span>
                    <p className="text-xs text-concrete-500 mt-0.5">{w.en}</p>
                  </div>
                  <span className={cn(
                    'text-xs font-mono px-1 py-0.5 rounded-sm shrink-0',
                    w.cefr === 'A1' ? 'bg-mustard-100 text-mustard-700' : 'bg-concrete-100 text-concrete-600'
                  )}>
                    {w.cefr}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Grammar */}
          <div className="bg-white border border-concrete-100 p-4">
            <p className="text-xs font-mono uppercase tracking-[0.05em] text-concrete-400 mb-3">
              Grammar
            </p>
            <div className="space-y-2">
              <div>
                <span className="font-mono text-sm text-bauhaus-700 bg-bauhaus-100 px-0.5">-iyor</span>
                <p className="text-xs text-concrete-500 mt-1">Present continuous tense suffix</p>
              </div>
            </div>
          </div>

          {/* Live indicator */}
          <p className="text-xs font-mono text-concrete-400 leading-relaxed">
            {isLive
              ? 'This page updates live as the teacher writes.'
              : 'This is an archived lesson. Content is fixed.'}
          </p>
        </aside>
      </div>
    </div>
  )
}
