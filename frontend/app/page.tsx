import Link from 'next/link'

export default function Home() {
  return (
    <div className="space-y-16">
      <section className="overflow-hidden rounded-3xl bg-gradient-to-br from-indigo-500 via-purple-500 to-sky-500 p-10 text-white shadow-2xl">
        <div className="max-w-2xl space-y-4">
          <p className="text-sm font-semibold uppercase tracking-[0.34em] text-indigo-100/80">
            Book with confidence
          </p>
          <h1 className="text-4xl font-semibold leading-tight sm:text-5xl">
            Your next stay is only a few taps away
          </h1>
          <p className="text-base text-indigo-100/90">
            Discover verified hotels, check live availability, and manage your reservations from a single streamlined
            interface built for travellers and property managers.
          </p>
          <div className="flex flex-wrap gap-3">
            <Link
              href="/hotels"
              className="rounded-md bg-white/95 px-5 py-2.5 text-sm font-semibold text-slate-900 transition hover:bg-white"
            >
              Browse hotels
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
