import Link from 'next/link'
import RoomBookingCard from './RoomBookingCard'
import type { HotelSummary, Room } from '../types'
import { getMockRooms } from '../mockData'

const BACKEND_BASE = process.env.BACKEND_URL ?? process.env.NEXT_PUBLIC_BACKEND_URL ?? 'http://localhost:8000'
const shouldUseMockData =
  process.env.NEXT_PUBLIC_USE_MOCK_DATA === 'true' || process.env.USE_MOCK_DATA === 'true'

async function getHotelRooms(
  id: string
): Promise<{ rooms: Room[]; hotel?: HotelSummary; error?: string; usingMockData?: boolean }> {
  if (shouldUseMockData) {
    return { ...getMockRooms(id), usingMockData: true }
  }

  try {
    const response = await fetch(`${BACKEND_BASE}/api/v1/hotels/${id}/rooms`, {
      cache: 'no-store',
      headers: { Accept: 'application/json' },
    })

    if (!response.ok) {
      throw new Error(`Backend responded with ${response.status}`)
    }

    const body = (await response.json()) as { rooms?: Room[]; hotel?: HotelSummary }
    return {
      rooms: Array.isArray(body.rooms) ? body.rooms : [],
      hotel: body.hotel,
      usingMockData: false,
    }
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Unable to connect to backend'
    const mock = getMockRooms(id)
    return { ...mock, error: message, usingMockData: true }
  }
}

export default async function HotelPage({ params }: { params: { id: string } }) {
  const hotelId = params.id
  const { rooms, hotel, error, usingMockData } = await getHotelRooms(hotelId)

  const hotelName = hotel?.name ?? `Hotel ${hotelId}`
  const hotelCity = hotel?.city
  const hotelDescription = hotel?.description
  const showError = Boolean(error && !usingMockData)
  const showMockNotice = Boolean(usingMockData && (rooms.length > 0 || error))

  return (
    <section className="space-y-6">
      <Link
        href="/hotels"
        className="inline-flex items-center gap-2 text-sm font-medium text-indigo-300 transition hover:text-white"
      >
        <span aria-hidden>{'<'}</span>
        Back to hotel list
      </Link>

      <header className="space-y-2">
        <p className="text-xs font-semibold uppercase tracking-[0.32em] text-indigo-300">Hotel detail</p>
        <h1 className="text-3xl font-semibold text-white">{hotelName}</h1>
        {hotelCity && <p className="text-sm text-slate-300">{hotelCity}</p>}
        {hotelDescription && <p className="text-sm text-slate-300">{hotelDescription}</p>}
      </header>

      {showError && (
        <div className="rounded-lg border border-red-500/40 bg-red-900/30 px-4 py-3 text-sm text-red-200">
          We were unable to load rooms for this property. {error}. Please verify the backend inventory endpoint.
        </div>
      )}

      {showMockNotice && (
        <div className="rounded-lg border border-amber-500/40 bg-amber-900/30 px-4 py-3 text-sm text-amber-100">
          Showing demo availability while the backend API is offline. Set <code className="font-mono text-xs">NEXT_PUBLIC_USE_MOCK_DATA=false</code> (or start the PHP server) to restore live inventory.
        </div>
      )}

      {!showError && rooms.length === 0 && (
        <div className="rounded-2xl border border-slate-800 bg-slate-900/70 px-6 py-10 text-center text-sm text-slate-300">
          No rooms have been configured for this hotel yet. Add availability from the admin portal and refresh the page.
        </div>
      )}

      {rooms.length > 0 && (
        <div className="space-y-4">
          {rooms.map((room) => (
            <RoomBookingCard
              key={room.id}
              room={room}
              hotelId={hotelId}
              hotelName={hotelName}
            />
          ))}
        </div>
      )}
    </section>
  )
}
