"use client"

import Link from 'next/link'
import type { Hotel } from './types'

type HotelsGridProps = {
  hotels: Hotel[]
}

export default function HotelsGrid({ hotels }: HotelsGridProps) {
  if (hotels.length === 0) {
    return null
  }

  return (
    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {hotels.map((hotel) => {
        const location = [hotel.city, hotel.address].filter(Boolean).join(' - ')
        return (
          <Link
            key={hotel.id}
            href={`/hotels/${hotel.id}`}
            className="group flex flex-col gap-3 rounded-2xl border border-slate-800 bg-slate-900/60 p-5 shadow-lg shadow-slate-950/30 transition hover:-translate-y-1 hover:border-indigo-400/70 hover:bg-slate-900/80"
          >
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.24em] text-indigo-300">Property</p>
              <h3 className="mt-2 text-lg font-semibold text-white">{hotel.name}</h3>
              {location && <p className="text-sm text-slate-400">{location}</p>}
            </div>
            {hotel.description && (
              <p className="text-sm text-slate-300" data-testid="hotel-description">
                {hotel.description}
              </p>
            )}
            <div className="mt-auto flex items-center justify-between text-xs text-slate-400">
              <span>View details</span>
              <span aria-hidden className="font-semibold text-indigo-300 transition group-hover:text-white">
                {'>'}
              </span>
            </div>
          </Link>
        )
      })}
    </div>
  )
}
