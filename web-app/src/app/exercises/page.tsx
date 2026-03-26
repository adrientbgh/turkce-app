import { AppShell } from '@/components/layout/app-shell'
import Link from 'next/link'
import { Plus, CircleDot, TextCursorInput, ArrowLeftRight } from 'lucide-react'

export default function ExercisesPage() {
  return (
    <AppShell>
      <div className="p-8">
        <div className="flex items-center justify-between mb-8">
          <h1 className="text-xl font-display font-semibold text-concrete-900">Exercise Library</h1>
          <Link
            href="/exercises/create"
            className="flex items-center gap-2 bg-vermilion-500 text-white px-4 py-2 text-sm font-mono hover:bg-vermilion-600 transition-colors"
          >
            <Plus size={14} />
            New Exercise
          </Link>
        </div>

        <div className="grid grid-cols-3 gap-4">
          {[
            { title: 'Greetings MCQ', type: 'multiple_choice', icon: CircleDot, difficulty: 1 },
            { title: 'Fill the Blank — Numbers', type: 'fill_blank', icon: TextCursorInput, difficulty: 2 },
            { title: 'Match Colors', type: 'match_pairs', icon: ArrowLeftRight, difficulty: 1 },
          ].map((ex) => (
            <div key={ex.title} className="bg-white border border-concrete-100 p-4 hover:shadow-[0_2px_8px_rgba(0,0,0,0.04)] transition-shadow">
              <div className="flex items-start justify-between mb-2">
                <ex.icon size={16} strokeWidth={1.5} className="text-concrete-400" />
                <span className="text-xs font-mono text-concrete-400">Diff {ex.difficulty}/5</span>
              </div>
              <h3 className="text-sm font-medium text-concrete-900 mb-1">{ex.title}</h3>
              <span className="text-xs font-mono text-concrete-400">{ex.type.replace('_', ' ')}</span>
            </div>
          ))}
        </div>
      </div>
    </AppShell>
  )
}
