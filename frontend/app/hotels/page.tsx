import HotelsGrid from './HotelsGrid'
import { getHotels } from './getHotels'

export default async function HotelsPage() {
  const { hotels, error, usingMockData } = await getHotels()
  const hasHotels = hotels.length > 0
  const showError = Boolean(error && !usingMockData)
  const showMockNotice = Boolean(usingMockData && (hotels.length > 0 || error))

  return (
    <section className="space-y-6">
      <header className="space-y-2">
        <h1 className="text-3xl font-semibold text-white">Explore Hotels</h1>
        <p className="max-w-2xl text-sm text-slate-300">
          Browse properties and drill into live room availability sourced from the PHP REST API. Results are fetched on
          demand so you are always working with the latest inventory snapshot.
        </p>
      </header>

      {showError && (
        <div className="rounded-lg border border-red-500/40 bg-red-900/30 px-4 py-3 text-sm text-red-200">
          We could not load the hotel list right now. {error}. Please try again after confirming the backend is
          reachable.
        </div>
      )}

      {showMockNotice && (
        <div className="rounded-lg border border-amber-500/40 bg-amber-900/30 px-4 py-3 text-sm text-amber-100">
          Showing demo data while the backend API is offline. Set <code className="font-mono text-xs">NEXT_PUBLIC_USE_MOCK_DATA=false</code> (or start the PHP server) to restore live results.
        </div>
      )}

      {hasHotels ? (
        <HotelsGrid hotels={hotels} />
      ) : (
        !showError && (
          <div className="rounded-2xl border border-slate-800 bg-slate-900/70 px-6 py-10 text-center text-sm text-slate-300">
            No hotels are available yet. Create a property in the admin portal to see it appear here.
          </div>
        )
      )}
    </section>
  )
}
