import { AppShell } from '@/components/layout/app-shell'
import { LessonsPanel } from '@/components/layout/lessons-panel'
import Link from 'next/link'
import { Plus } from 'lucide-react'

export default function LessonsPage() {
  return (
    <AppShell panel={<LessonsPanel />}>
      <div className="p-8">
        <div className="flex items-center justify-between mb-8">
          <h1 className="text-xl font-display font-semibold text-concrete-900">Lessons</h1>
          <Link
            href="/lessons/new"
            className="flex items-center gap-2 bg-vermilion-500 text-white px-4 py-2 text-sm font-mono hover:bg-vermilion-600 transition-colors"
          >
            <Plus size={14} />
            New Lesson
          </Link>
        </div>

        <table className="w-full">
          <thead>
            <tr className="bg-concrete-100">
              <th className="text-left text-xs font-mono uppercase tracking-[0.08em] text-concrete-500 px-4 py-2.5">Title</th>
              <th className="text-left text-xs font-mono uppercase tracking-[0.08em] text-concrete-500 px-4 py-2.5">Status</th>
              <th className="text-left text-xs font-mono uppercase tracking-[0.08em] text-concrete-500 px-4 py-2.5">Date</th>
              <th className="text-left text-xs font-mono uppercase tracking-[0.08em] text-concrete-500 px-4 py-2.5">Students</th>
            </tr>
          </thead>
          <tbody>
            {[
              { id: '1', title: 'Selamlaşma', status: 'live', date: '2026-03-26', students: 8 },
              { id: '2', title: 'Sayılar', status: 'completed', date: '2026-03-24', students: 10 },
              { id: '3', title: 'Renkler', status: 'draft', date: '2026-03-28', students: 0 },
            ].map((lesson) => (
              <tr key={lesson.id} className="border-b border-concrete-100 hover:bg-concrete-50 transition-colors">
                <td className="px-4 py-2.5">
                  <Link href={`/lessons/${lesson.id}`} className="text-sm text-concrete-900 hover:text-vermilion-500 transition-colors">
                    {lesson.title}
                  </Link>
                </td>
                <td className="px-4 py-2.5">
                  <span className={`text-xs font-mono px-1.5 py-0.5 ${
                    lesson.status === 'live' ? 'bg-green-100 text-green-700' :
                    lesson.status === 'completed' ? 'bg-bauhaus-100 text-bauhaus-700' :
                    'bg-concrete-100 text-concrete-600'
                  }`}>
                    {lesson.status}
                  </span>
                </td>
                <td className="px-4 py-2.5 font-mono text-sm text-concrete-500">{lesson.date}</td>
                <td className="px-4 py-2.5 font-mono text-sm text-concrete-500">{lesson.students}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </AppShell>
  )
}
