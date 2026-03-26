import { AppShell } from '@/components/layout/app-shell'

export default function StudentsPage() {
  return (
    <AppShell>
      <div className="p-8">
        <h1 className="text-xl font-display font-semibold text-concrete-900 mb-8">Students</h1>
        <div className="grid grid-cols-3 gap-4">
          {[
            { name: 'Ahmet Yılmaz', level: 'B1', accuracy: '82%', streak: 7 },
            { name: 'Fatma Demir', level: 'A2', accuracy: '74%', streak: 3 },
            { name: 'Mehmet Çelik', level: 'A1', accuracy: '61%', streak: 1 },
          ].map((student) => (
            <div key={student.name} className="bg-white border border-concrete-100 p-4 hover:shadow-[0_2px_8px_rgba(0,0,0,0.04)] transition-shadow">
              <div className="flex items-start justify-between mb-3">
                <div className="w-8 h-8 bg-concrete-200 flex items-center justify-center text-xs font-mono text-concrete-600">
                  {student.name.split(' ').map((n) => n[0]).join('')}
                </div>
                <span className="text-xs font-mono px-1.5 py-0.5 bg-bauhaus-100 text-bauhaus-700 rounded-sm">{student.level}</span>
              </div>
              <h3 className="text-sm font-medium text-concrete-900">{student.name}</h3>
              <div className="flex gap-4 mt-2">
                <span className="text-xs text-concrete-500">Acc: <span className="font-mono text-concrete-700">{student.accuracy}</span></span>
                <span className="text-xs text-concrete-500">Streak: <span className="font-mono text-concrete-700">{student.streak}d</span></span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </AppShell>
  )
}
