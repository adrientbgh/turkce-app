'use client'

import { useState, useEffect } from 'react'
import { cn } from '@/lib/utils'
import {
  Bold, Italic, Underline, Heading1, Heading2,
  BookMarked, Tag, Sparkles, Timer
} from 'lucide-react'

interface WhiteboardCanvasProps {
  lessonId: string
}

export function WhiteboardCanvas({ lessonId: _lessonId }: WhiteboardCanvasProps) {
  const [elapsedSeconds, setElapsedSeconds] = useState(0)
  const [isLive, setIsLive] = useState(false)
  const [sidePanelTab, setSidePanelTab] = useState<'vocab' | 'grammar' | 'notes'>('vocab')
  const [lessonTitle] = useState('Selamlaşma — Greetings')

  useEffect(() => {
    if (!isLive) return
    const interval = setInterval(() => {
      setElapsedSeconds((s) => s + 1)
    }, 1000)
    return () => clearInterval(interval)
  }, [isLive])

  const formatTime = (seconds: number) => {
    const m = Math.floor(seconds / 60).toString().padStart(2, '0')
    const s = (seconds % 60).toString().padStart(2, '0')
    return `${m}:${s}`
  }

  return (
    <div className="flex flex-col h-screen overflow-hidden">
      {/* Topstrip */}
      <div className="h-10 border-b border-concrete-200 flex items-center justify-between px-4 shrink-0 bg-concrete-50">
        <div className="flex items-center gap-3">
          <span className="font-body text-sm text-concrete-900 font-medium">{lessonTitle}</span>
          {isLive && (
            <span className="text-xs font-mono px-1.5 py-0.5 bg-green-100 text-green-700">
              LIVE
            </span>
          )}
        </div>
        <div className="flex items-center gap-3">
          <span className="font-mono text-xs text-concrete-400">
            <Timer size={12} className="inline mr-1" />
            {formatTime(elapsedSeconds)}
          </span>
          <button
            onClick={() => setIsLive((v) => !v)}
            className={cn(
              'text-xs font-mono px-3 py-1 transition-colors',
              isLive
                ? 'bg-concrete-200 text-concrete-700 hover:bg-concrete-300'
                : 'bg-vermilion-500 text-white hover:bg-vermilion-600'
            )}
          >
            {isLive ? 'End Session' : 'Go Live'}
          </button>
        </div>
      </div>

      {/* Main workspace */}
      <div className="flex flex-1 overflow-hidden">
        {/* Whiteboard */}
        <div className="flex flex-col flex-1 overflow-hidden">
          <div className="flex-1 overflow-y-auto bg-white px-10 py-8">
            {/* Section header */}
            <div className="mb-6">
              <p className="text-xs font-mono uppercase tracking-[0.12em] text-concrete-500 border-b border-concrete-200 pb-2 mb-3">
                Introduction / Giriş
              </p>
              {/* Note blocks */}
              <div className="group relative pl-4 py-1.5 border-l-2 border-concrete-300 hover:border-vermilion-500 transition-colors mb-2">
                <p className="text-base text-concrete-900">
                  Merhaba! — Hello! <span className="bg-mustard-100 text-mustard-800 border-b-2 border-mustard-400 px-0.5 font-medium hover:bg-mustard-200 cursor-pointer">merhaba</span> is the standard greeting.
                </p>
                <span className="absolute right-0 top-1.5 font-mono text-xs text-concrete-300 opacity-0 group-hover:opacity-100 transition-opacity">
                  00:00
                </span>
              </div>
              <div className="group relative pl-4 py-1.5 border-l-2 border-concrete-300 hover:border-vermilion-500 transition-colors mb-2">
                <p className="text-base text-concrete-900">
                  Verb conjugation: <span className="bg-bauhaus-100 text-bauhaus-800 font-mono text-sm px-0.5">-iyor</span> is the present continuous suffix.
                </p>
                <span className="absolute right-0 top-1.5 font-mono text-xs text-concrete-300 opacity-0 group-hover:opacity-100 transition-opacity">
                  02:15
                </span>
              </div>
            </div>

            {/* Writing area */}
            <div className="mt-8">
              <textarea
                className="w-full min-h-48 text-base text-concrete-900 bg-white resize-none outline-none placeholder:text-concrete-300"
                placeholder="Start writing your lesson notes here… (ç ğ ı ö ş ü İ)"
              />
            </div>
          </div>

          {/* Toolbar (sticky bottom of whiteboard) */}
          <div className="h-10 border-t border-concrete-200 bg-concrete-50 flex items-center px-4 gap-1 shrink-0">
            <div className="flex items-center gap-0.5 mr-3">
              {[
                { icon: Bold, label: 'Bold' },
                { icon: Italic, label: 'Italic' },
                { icon: Underline, label: 'Underline' },
              ].map(({ icon: Icon, label }) => (
                <button
                  key={label}
                  title={label}
                  className="w-7 h-7 flex items-center justify-center text-concrete-500 hover:text-concrete-900 hover:border hover:border-concrete-300 transition-colors font-mono text-xs"
                >
                  <Icon size={14} strokeWidth={1.5} />
                </button>
              ))}
            </div>
            <div className="flex items-center gap-0.5 mr-3 border-l border-concrete-200 pl-3">
              {[
                { icon: Heading1, label: 'H1' },
                { icon: Heading2, label: 'H2' },
              ].map(({ icon: Icon, label }) => (
                <button
                  key={label}
                  title={label}
                  className="w-7 h-7 flex items-center justify-center text-concrete-500 hover:text-concrete-900 hover:border hover:border-concrete-300 transition-colors"
                >
                  <Icon size={14} strokeWidth={1.5} />
                </button>
              ))}
            </div>
            <div className="flex items-center gap-0.5 border-l border-concrete-200 pl-3">
              <button
                title="Add vocabulary"
                className="flex items-center gap-1 px-2 h-7 text-xs font-mono text-mustard-600 hover:border hover:border-mustard-300 hover:bg-mustard-50 transition-colors"
              >
                <BookMarked size={12} strokeWidth={1.5} />
                Vocab
              </button>
              <button
                title="Add grammar annotation"
                className="flex items-center gap-1 px-2 h-7 text-xs font-mono text-bauhaus-600 hover:border hover:border-bauhaus-300 hover:bg-bauhaus-50 transition-colors"
              >
                <Tag size={12} strokeWidth={1.5} />
                Gram
              </button>
            </div>
            <div className="ml-auto">
              <button className="flex items-center gap-1.5 px-3 h-7 text-xs font-mono text-vermilion-500 border border-vermilion-300 hover:bg-vermilion-50 transition-colors">
                <Sparkles size={12} strokeWidth={1.5} />
                AI Assist
              </button>
            </div>
          </div>
        </div>

        {/* Side panel */}
        <div className="w-[280px] border-l border-concrete-200 bg-concrete-50 flex flex-col shrink-0">
          {/* Tabs */}
          <div className="flex border-b border-concrete-200 shrink-0">
            {(['vocab', 'grammar', 'notes'] as const).map((tab) => (
              <button
                key={tab}
                onClick={() => setSidePanelTab(tab)}
                className={cn(
                  'flex-1 py-2 text-xs font-mono uppercase tracking-[0.05em] transition-colors',
                  sidePanelTab === tab
                    ? 'text-concrete-900 border-b-2 border-vermilion-500 -mb-px'
                    : 'text-concrete-400 hover:text-concrete-700'
                )}
              >
                {tab}
              </button>
            ))}
          </div>

          {/* Panel content */}
          <div className="flex-1 overflow-y-auto p-3">
            {sidePanelTab === 'vocab' && (
              <div className="space-y-2">
                <p className="text-xs font-mono text-concrete-400 uppercase tracking-[0.05em] mb-3">Vocabulary</p>
                {[
                  { tr: 'merhaba', en: 'hello', cefr: 'A1' },
                  { tr: 'günaydın', en: 'good morning', cefr: 'A1' },
                  { tr: 'iyi günler', en: 'good day', cefr: 'A1' },
                ].map((word) => (
                  <div key={word.tr} className="bg-white border border-concrete-100 p-2">
                    <div className="flex items-start justify-between">
                      <div>
                        <span className="text-sm font-medium bg-mustard-100 text-mustard-800 px-0.5">{word.tr}</span>
                        <p className="text-xs text-concrete-500 mt-0.5">{word.en}</p>
                      </div>
                      <span className="text-xs font-mono px-1 py-0.5 bg-mustard-100 text-mustard-700 rounded-sm">{word.cefr}</span>
                    </div>
                  </div>
                ))}
              </div>
            )}
            {sidePanelTab === 'grammar' && (
              <div>
                <p className="text-xs font-mono text-concrete-400 uppercase tracking-[0.05em] mb-3">Grammar</p>
                <div className="bg-white border border-concrete-100 p-2 mb-2">
                  <span className="font-mono text-sm text-bauhaus-700 bg-bauhaus-100 px-0.5">-iyor</span>
                  <p className="text-xs text-concrete-500 mt-1">Present continuous tense suffix</p>
                </div>
              </div>
            )}
            {sidePanelTab === 'notes' && (
              <div>
                <p className="text-xs font-mono text-concrete-400 uppercase tracking-[0.05em] mb-3">Notes</p>
                <textarea
                  className="w-full h-32 text-sm bg-white border border-concrete-100 p-2 resize-none outline-none text-concrete-700 placeholder:text-concrete-300"
                  placeholder="Quick notes…"
                />
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
