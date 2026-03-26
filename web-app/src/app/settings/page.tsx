import { AppShell } from '@/components/layout/app-shell'

export default function SettingsPage() {
  return (
    <AppShell>
      <div className="p-8 max-w-2xl">
        <h1 className="text-xl font-display font-semibold text-concrete-900 mb-8">Settings</h1>
        <div className="space-y-6">
          {['Account', 'Notifications', 'Preferences'].map((section) => (
            <div key={section} className="bg-white border border-concrete-100 p-4">
              <h2 className="text-xs font-mono uppercase tracking-[0.08em] text-concrete-400 mb-3">{section}</h2>
              <p className="text-sm text-concrete-500">Settings coming soon.</p>
            </div>
          ))}
        </div>
      </div>
    </AppShell>
  )
}
