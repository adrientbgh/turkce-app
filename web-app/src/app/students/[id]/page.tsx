import { AppShell } from '@/components/layout/app-shell'

export default function StudentDetailPage({ params: _params }: { params: { id: string } }) {
  return (
    <AppShell>
      <div className="p-8">
        <h1 className="text-xl font-display font-semibold text-concrete-900 mb-8">Student Detail</h1>
        <p className="text-sm text-concrete-500">Student profile and progress — coming in Phase 6.</p>
      </div>
    </AppShell>
  )
}
