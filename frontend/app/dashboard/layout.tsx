import ProtectedRoute from '../components/ProtectedRoute'

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  return (
    <ProtectedRoute>
      <section className="space-y-8">
        <header className="space-y-2">
          <p className="text-xs font-semibold uppercase tracking-[0.34em] text-indigo-300">Your dashboard</p>
          <h1 className="text-3xl font-semibold text-white">Manage your stays</h1>
          <p className="max-w-2xl text-sm text-slate-300">
            Upcoming trips, past itineraries, and reservation controls live here. Data comes directly from the PHP
            backend so actions remain in sync across devices.
          </p>
        </header>
        {children}
      </section>
    </ProtectedRoute>
  )
}
