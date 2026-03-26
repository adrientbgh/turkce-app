'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { cn } from '@/lib/utils'
import { Plus } from 'lucide-react'

const mockLessons = [
  { id: '1', title: 'Selamlaşma — Greetings', status: 'live' as const },
  { id: '2', title: 'Sayılar — Numbers', status: 'completed' as const },
  { id: '3', title: 'Renkler — Colors', status: 'draft' as const },
]

export function LessonsPanel() {
  const pathname = usePathname()

  return (
    <div className="flex flex-col h-full">
      <div className="px-3 py-2 border-b border-concrete-200 flex items-center justify-between">
        <span className="text-xs font-mono uppercase tracking-[0.12em] text-concrete-500">Lessons</span>
        <Link href="/lessons/new" className="text-concrete-400 hover:text-concrete-700 transition-colors">
          <Plus size={14} />
        </Link>
      </div>
      <nav className="flex-1 py-1">
        {mockLessons.map((lesson) => {
          const isActive = pathname === `/lessons/${lesson.id}`
          return (
            <Link
              key={lesson.id}
              href={`/lessons/${lesson.id}`}
              className={cn(
                'relative flex flex-col px-3 py-2 text-sm transition-colors',
                isActive
                  ? 'bg-concrete-100 text-concrete-900'
                  : 'text-concrete-600 hover:bg-concrete-50 hover:text-concrete-900'
              )}
            >
              {isActive && (
                <div className="absolute left-0 top-0 bottom-0 w-0.5 bg-vermilion-500" />
              )}
              <span className="truncate font-body">{lesson.title}</span>
              <span className={cn(
                'text-xs font-mono mt-0.5',
                lesson.status === 'live' && 'text-green-600',
                lesson.status === 'completed' && 'text-bauhaus-500',
                lesson.status === 'draft' && 'text-concrete-400',
              )}>
                {lesson.status}
              </span>
            </Link>
          )
        })}
      </nav>
    </div>
  )
}
