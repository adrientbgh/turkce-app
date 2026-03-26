import { AppShell } from '@/components/layout/app-shell'
import { LessonsPanel } from '@/components/layout/lessons-panel'
import { Calendar, TrendingUp, Users, BookOpen } from 'lucide-react'

export default function DashboardPage() {
  return (
    <AppShell panel={<LessonsPanel />}>
      <div className="p-8">
        <div className="mb-8">
          <h1 className="text-xl font-display font-semibold text-concrete-900">Dashboard</h1>
          <p className="text-sm text-concrete-500 mt-1">Thursday, March 26 2026</p>
        </div>

        <div className="grid grid-cols-4 gap-4 mb-8">
          {[
            { label: 'Active Students', value: '12', icon: Users, color: 'text-bauhaus-500' },
            { label: 'Lessons This Week', value: '4', icon: BookOpen, color: 'text-vermilion-500' },
            { label: 'Exercises Pending', value: '23', icon: Calendar, color: 'text-mustard-600' },
            { label: 'Avg Accuracy', value: '78%', icon: TrendingUp, color: 'text-green-600' },
          ].map((stat) => (
            <div key={stat.label} className="bg-white border border-concrete-100 p-4">
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-xs font-mono uppercase tracking-[0.08em] text-concrete-400">{stat.label}</p>
                  <p className="text-2xl font-mono font-bold text-concrete-900 mt-1">{stat.value}</p>
                </div>
                <stat.icon size={16} strokeWidth={1.5} className={stat.color} />
              </div>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-2 gap-6">
          <div className="bg-white border border-concrete-100 p-4">
            <h2 className="text-xs font-mono uppercase tracking-[0.08em] text-concrete-400 mb-3">Upcoming Lessons</h2>
            <div className="space-y-2">
              {['Today 14:00 — Selamlaşma', 'Fri 10:00 — Sayılar', 'Mon 15:30 — Renkler'].map((lesson) => (
                <div key={lesson} className="text-sm text-concrete-700 border-l-2 border-concrete-200 pl-3 py-1">{lesson}</div>
              ))}
            </div>
          </div>
          <div className="bg-white border border-concrete-100 p-4">
            <h2 className="text-xs font-mono uppercase tracking-[0.08em] text-concrete-400 mb-3">Recent Activity</h2>
            <div className="space-y-2">
              {['Ahmet submitted Exercise 3', 'Fatma completed Vocabulary review', 'New student: Mehmet'].map((activity) => (
                <div key={activity} className="text-sm text-concrete-700 border-l-2 border-concrete-200 pl-3 py-1">{activity}</div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </AppShell>
  )
}
