'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import {
  BookOpen,
  Dumbbell,
  Users,
  Library,
  Settings,
} from 'lucide-react'
import { cn } from '@/lib/utils'

const navItems = [
  { href: '/', icon: BookOpen, label: 'Lessons', section: 'lessons' },
  { href: '/exercises', icon: Dumbbell, label: 'Exercises', section: 'exercises' },
  { href: '/students', icon: Users, label: 'Students', section: 'students' },
  { href: '/vocabulary', icon: Library, label: 'Vocabulary', section: 'vocabulary' },
]

export function Rail() {
  const pathname = usePathname()

  return (
    <div className="w-[52px] bg-concrete-900 flex flex-col items-center py-3 shrink-0 h-screen sticky top-0">
      {/* Logo */}
      <div className="w-7 h-7 bg-vermilion-500 flex items-center justify-center mb-6">
        <span className="text-white font-display font-bold text-xs">T</span>
      </div>

      {/* Nav items */}
      <nav className="flex flex-col items-center gap-1 flex-1">
        {navItems.map(({ href, icon: Icon, label }) => {
          const isActive = href === '/' ? pathname === '/' || pathname.startsWith('/lessons') : pathname.startsWith(href)
          return (
            <Link
              key={href}
              href={href}
              title={label}
              className={cn(
                'relative w-full flex items-center justify-center h-10 transition-colors',
                isActive
                  ? 'text-white'
                  : 'text-concrete-500 hover:text-concrete-300'
              )}
            >
              {isActive && (
                <div className="absolute left-0 top-0 bottom-0 w-0.5 bg-vermilion-500" />
              )}
              <Icon size={18} strokeWidth={1.5} />
            </Link>
          )
        })}
      </nav>

      {/* Settings at bottom */}
      <Link
        href="/settings"
        title="Settings"
        className={cn(
          'w-full flex items-center justify-center h-10 transition-colors',
          pathname === '/settings'
            ? 'text-white'
            : 'text-concrete-500 hover:text-concrete-300'
        )}
      >
        <Settings size={18} strokeWidth={1.5} />
      </Link>
    </div>
  )
}
