import type { Hotel } from './types'
import { mockHotels } from './mockData'

const BACKEND_BASE =
  process.env.BACKEND_URL ?? process.env.NEXT_PUBLIC_BACKEND_URL ?? 'http://localhost:8000'

const shouldUseMockData =
  process.env.NEXT_PUBLIC_USE_MOCK_DATA === 'true' || process.env.USE_MOCK_DATA === 'true'

export async function getHotels(): Promise<{
  hotels: Hotel[]
  error?: string
  usingMockData?: boolean
}> {
  if (shouldUseMockData) {
    return { hotels: mockHotels, usingMockData: true }
  }

  try {
    const response = await fetch(`${BACKEND_BASE}/api/v1/hotels`, {
      cache: 'no-store',
      headers: { Accept: 'application/json' },
    })

    if (!response.ok) {
      throw new Error(`Backend responded with ${response.status}`)
    }

    const body = (await response.json()) as { hotels?: Hotel[] }
    const hotels = Array.isArray(body.hotels) ? body.hotels : []
    return { hotels, usingMockData: false }
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Unable to connect to backend'
    return { hotels: mockHotels, error: message, usingMockData: true }
  }
}
