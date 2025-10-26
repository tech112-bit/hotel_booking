import ProtectedRoute from '../components/ProtectedRoute'

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <ProtectedRoute>
      <section className="space-y-8">
        <header className="space-y-2">
          <p className="text-xs font-semibold uppercase tracking-[0.34em] text-indigo-300">Hotel admin</p>
          <h1 className="text-3xl font-semibold text-white">Control center</h1>
          <p className="max-w-2xl text-sm text-slate-300">
            Configure inventory, monitor booking performance, and trigger manual overrides. This surface will connect to
            the PHP admin endpoints during the next milestone.
          </p>
        </header>
        {children}
      </section>
    </ProtectedRoute>
  )
}
