import { AppShell } from '@/components/layout/app-shell'
import { Plus } from 'lucide-react'

export default function VocabularyPage() {
  return (
    <AppShell>
      <div className="p-8">
        <div className="flex items-center justify-between mb-8">
          <h1 className="text-xl font-display font-semibold text-concrete-900">Vocabulary Bank</h1>
          <button className="flex items-center gap-2 bg-vermilion-500 text-white px-4 py-2 text-sm font-mono hover:bg-vermilion-600 transition-colors">
            <Plus size={14} />
            Add Word
          </button>
        </div>
        <table className="w-full">
          <thead>
            <tr className="bg-concrete-100">
              {['Turkish', 'English', 'Pronunciation', 'CEFR', 'Topic'].map((h) => (
                <th key={h} className="text-left text-xs font-mono uppercase tracking-[0.08em] text-concrete-500 px-4 py-2.5">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {[
              { tr: 'merhaba', en: 'hello', pron: 'mer-HA-ba', cefr: 'A1', topic: 'greetings' },
              { tr: 'günaydın', en: 'good morning', pron: 'gü-NAY-dın', cefr: 'A1', topic: 'greetings' },
              { tr: 'bir', en: 'one', pron: 'bir', cefr: 'A1', topic: 'numbers' },
            ].map((word) => (
              <tr key={word.tr} className="border-b border-concrete-100 hover:bg-concrete-50">
                <td className="px-4 py-2.5 text-sm font-medium text-mustard-800 bg-mustard-50">{word.tr}</td>
                <td className="px-4 py-2.5 text-sm text-concrete-700">{word.en}</td>
                <td className="px-4 py-2.5 font-mono text-xs text-concrete-400">{word.pron}</td>
                <td className="px-4 py-2.5">
                  <span className="text-xs font-mono px-1 py-0.5 bg-mustard-100 text-mustard-700 rounded-sm">{word.cefr}</span>
                </td>
                <td className="px-4 py-2.5 text-xs text-concrete-500">{word.topic}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </AppShell>
  )
}
