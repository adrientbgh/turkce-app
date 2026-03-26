import { TopNav } from './top-nav'
import { cn } from '@/lib/utils'

interface AppShellProps {
  panel?: React.ReactNode
  children: React.ReactNode
  noPadding?: boolean
}

export function AppShell({ panel, children, noPadding }: AppShellProps) {
  return (
    <div className="flex flex-col h-screen overflow-hidden bg-concrete-50">
      <TopNav />
      <div className="flex flex-1 overflow-hidden">
        {panel && (
          <div className="w-60 border-r border-concrete-200 bg-concrete-50 flex flex-col shrink-0 overflow-y-auto">
            {panel}
          </div>
        )}
        <main className={cn('flex-1 overflow-auto', noPadding ? '' : '')}>
          {children}
        </main>
      </div>
    </div>
  )
}
