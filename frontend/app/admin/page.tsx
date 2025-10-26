const panels = [
  {
    title: 'Inventory status',
    description:
      'Review room availability across properties. Real-time occupancy metrics will populate here after the availability endpoints are integrated.',
  },
  {
    title: 'Booking queue',
    description:
      'Track new reservations, pending approvals, and cancellations requiring attention. The list will hydrate from the `/api/v1/admin/bookings` endpoint once implemented.',
  },
  {
    title: 'Notifications',
    description:
      'Trigger resend of confirmation emails or OTP messages. Hook this panel into the notification service to keep guests informed.',
  },
  {
    title: 'Reports & exports',
    description:
      'Generate nightly summaries and CSV exports for finance. Future iterations will expose a download action linked to the reporting API.',
  },
]

export default function AdminPage() {
  return (
    <div className="grid gap-6 lg:grid-cols-2">
      {panels.map((panel) => (
        <article
          key={panel.title}
          className="rounded-2xl border border-slate-800 bg-slate-900/60 p-6 shadow-lg shadow-slate-950/30"
        >
          <h2 className="text-lg font-semibold text-white">{panel.title}</h2>
          <p className="mt-2 text-sm text-slate-300">{panel.description}</p>
          <div className="mt-4 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.28em] text-indigo-300">
            Coming soon
          </div>
        </article>
      ))}
    </div>
  )
}
