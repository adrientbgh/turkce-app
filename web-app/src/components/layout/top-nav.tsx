'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Timer, Sparkles, Share2 } from 'lucide-react'
import { cn } from '@/lib/utils'

const NAV_LINKS = [
  { href: '/', label: 'Lessons', match: (p: string) => p === '/' || p.startsWith('/lessons') },
  { href: '/exercises', label: 'Exercises', match: (p: string) => p.startsWith('/exercises') },
  { href: '/students', label: 'Students', match: (p: string) => p.startsWith('/students') },
  { href: '/vocabulary', label: 'Vocabulary', match: (p: string) => p.startsWith('/vocabulary') },
  { href: '/grammar', label: 'Grammar', match: (p: string) => p.startsWith('/grammar') },
  { href: '/settings', label: 'Settings', match: (p: string) => p.startsWith('/settings') },
]

interface TopNavProps {
  /** Lesson-specific props — only used when isLessonMode=true */
  isLessonMode?: boolean
  lessonTitle?: string
  isLive?: boolean
  elapsedSeconds?: number
  onGoLive?: () => void
  onSummarize?: () => void
  onAssignExercises?: () => void
  onShare?: () => void
}

export function TopNav({
  isLessonMode = false,
  lessonTitle,
  isLive,
  elapsedSeconds = 0,
  onGoLive,
  onSummarize,
  onAssignExercises,
  onShare,
}: TopNavProps) {
  const pathname = usePathname()

  const mm = Math.floor(elapsedSeconds / 60).toString().padStart(2, '0')
  const ss = (elapsedSeconds % 60).toString().padStart(2, '0')

  return (
    <header className="h-12 bg-white border-b border-concrete-200 flex items-center px-4 shrink-0 gap-0 z-40">
      {/* Logo */}
      <Link
        href="/"
        className="font-[family-name:var(--font-syne)] font-bold text-base text-concrete-900 tracking-tight mr-6 shrink-0 hover:text-vermilion-500 transition-colors"
      >
        Türkçe
      </Link>

      {/* Lesson breadcrumb (lesson mode only) */}
      {isLessonMode && lessonTitle && (
        <div className="flex items-center gap-2 mr-4 shrink-0">
          <span className="text-concrete-300 text-sm font-mono">/</span>
          <span className="text-sm font-body text-concrete-700 font-medium">{lessonTitle}</span>
          {isLive && (
            <span className="text-xs font-mono px-1.5 py-0.5 bg-[rgba(61,139,94,0.12)] text-[#3d8b5e]">
              LIVE
            </span>
          )}
        </div>
      )}

      {/* Nav links — only in standard mode */}
      {!isLessonMode && (
        <nav className="flex items-center flex-1">
          {NAV_LINKS.map(({ href, label, match }) => {
            const isActive = match(pathname)
            return (
              <Link
                key={href}
                href={href}
                className={cn(
                  'relative px-3 h-12 flex items-center text-sm font-body transition-colors select-none',
                  isActive ? 'text-concrete-900' : 'text-concrete-500 hover:text-concrete-900'
                )}
              >
                {label}
                {isActive && (
                  <span className="absolute bottom-0 left-3 right-3 h-0.5 bg-vermilion-500" style={{ marginBottom: '-1px' }} />
                )}
              </Link>
            )
          })}
        </nav>
      )}

      {/* Spacer (lesson mode) */}
      {isLessonMode && <div className="flex-1" />}

      {/* Right side controls */}
      <div className="flex items-center gap-1.5 shrink-0">
        {/* Go Live / End Session toggle */}
        {isLessonMode && onGoLive && (
          <button
            onClick={onGoLive}
            className={cn(
              'text-xs font-mono px-3 h-7 transition-colors',
              isLive
                ? 'bg-concrete-200 text-concrete-700 hover:bg-concrete-300'
                : 'bg-vermilion-500 text-white hover:bg-vermilion-600'
            )}
          >
            {isLive ? 'End Session' : 'Go Live'}
          </button>
        )}

        {/* Timer */}
        {isLessonMode && (
          <div className="flex items-center gap-1 px-2">
            <Timer size={12} strokeWidth={1.5} className="text-concrete-400" />
            <span className="font-mono text-xs text-concrete-500 tabular-nums">
              {mm}:{ss}
            </span>
          </div>
        )}

        {/* Summarize (ghost) */}
        {isLessonMode && onSummarize && (
          <button
            onClick={onSummarize}
            className="flex items-center gap-1.5 px-2.5 h-7 text-xs font-mono text-concrete-600 hover:text-concrete-900 hover:bg-concrete-100 transition-colors"
          >
            <Sparkles size={12} strokeWidth={1.5} />
            Summarize
          </button>
        )}

        {/* Share */}
        {isLessonMode && onShare && (
          <button
            onClick={onShare}
            className="flex items-center gap-1.5 px-2.5 h-7 text-xs font-mono border border-concrete-300 text-concrete-600 hover:bg-concrete-50 transition-colors"
          >
            <Share2 size={12} strokeWidth={1.5} />
            Share
          </button>
        )}

        {/* Assign exercises (primary) */}
        {isLessonMode && onAssignExercises && (
          <button
            onClick={onAssignExercises}
            className="flex items-center gap-1.5 px-3 h-7 text-xs font-mono bg-vermilion-500 text-white hover:bg-vermilion-600 transition-colors"
          >
            Assign exercises
          </button>
        )}

        {/* User avatar */}
        <div className="w-7 h-7 bg-concrete-200 flex items-center justify-center ml-1 text-xs font-mono text-concrete-600 select-none">
          T
        </div>
      </div>
    </header>
  )
}
