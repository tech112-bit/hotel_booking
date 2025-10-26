import CancelBookingCard from './CancelBookingCard'

const highlights = [
  {
    title: 'Upcoming reservations',
    description:
      'Live booking data will populate here once the `/api/v1/bookings` read endpoint is connected. Guests will see itineraries and arrival details in chronological order.',
  },
  {
    title: 'Modify reservations',
    description:
      'Adjust dates, upgrade rooms, or add services. This panel will surface mutation controls backed by the PHP booking service.',
  },
  {
    title: 'Travel documents',
    description:
      'Download invoices, confirmations, and shareable itineraries. Export hooks will connect to the reporting API in a later sprint.',
  },
]

export default function DashboardPage() {
  return (
    <div className="grid gap-6 lg:grid-cols-[2fr,1fr]">
      <div className="space-y-6">
        <div className="grid gap-5 md:grid-cols-2">
          {highlights.map((highlight) => (
            <article
              key={highlight.title}
              className="flex flex-col gap-3 rounded-2xl border border-slate-800 bg-slate-900/60 p-6 shadow-lg shadow-slate-950/30"
            >
              <div>
                <h2 className="text-xl font-semibold text-white">{highlight.title}</h2>
                <p className="mt-2 text-sm text-slate-300">{highlight.description}</p>
              </div>
              <div className="mt-auto text-xs font-semibold uppercase tracking-[0.28em] text-indigo-300">
                Coming soon
              </div>
            </article>
          ))}
        </div>
        <article className="rounded-2xl border border-slate-800 bg-slate-900/60 p-6 shadow-lg shadow-slate-950/30">
          <h2 className="text-xl font-semibold text-white">Stay in sync</h2>
          <p className="mt-2 text-sm text-slate-300">
            Reservations created from the hotel detail page appear here automatically. Guests can manage bookings, while
            hotel staff retain full visibility of modifications and OTP-backed confirmations.
          </p>
          <p className="mt-4 text-xs font-semibold uppercase tracking-[0.28em] text-indigo-300">
            End-to-end management
          </p>
        </article>
      </div>
      <CancelBookingCard />
    </div>
  )
}
