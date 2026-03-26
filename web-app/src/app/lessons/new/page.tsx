import { AppShell } from '@/components/layout/app-shell'
import { LessonsPanel } from '@/components/layout/lessons-panel'

export default function NewLessonPage() {
  return (
    <AppShell panel={<LessonsPanel />}>
      <div className="p-8 max-w-2xl">
        <h1 className="text-xl font-display font-semibold text-concrete-900 mb-8">New Lesson</h1>
        <div className="space-y-4">
          <div>
            <label className="block text-xs font-mono uppercase tracking-[0.08em] text-concrete-500 mb-2">Title</label>
            <input
              type="text"
              placeholder="e.g. Selamlaşma — Greetings"
              className="w-full border border-concrete-200 bg-white px-3 py-2 text-sm text-concrete-900 outline-none focus:border-vermilion-400 transition-colors"
            />
          </div>
          <div>
            <label className="block text-xs font-mono uppercase tracking-[0.08em] text-concrete-500 mb-2">Scheduled At</label>
            <input
              type="datetime-local"
              className="w-full border border-concrete-200 bg-white px-3 py-2 text-sm text-concrete-900 outline-none focus:border-vermilion-400 font-mono transition-colors"
            />
          </div>
          <div>
            <label className="block text-xs font-mono uppercase tracking-[0.08em] text-concrete-500 mb-2">Description</label>
            <textarea
              rows={4}
              placeholder="What will this lesson cover?"
              className="w-full border border-concrete-200 bg-white px-3 py-2 text-sm text-concrete-900 outline-none focus:border-vermilion-400 resize-none transition-colors"
            />
          </div>
          <button className="bg-vermilion-500 text-white px-6 py-2 text-sm font-mono hover:bg-vermilion-600 transition-colors">
            Create Lesson
          </button>
        </div>
      </div>
    </AppShell>
  )
}
