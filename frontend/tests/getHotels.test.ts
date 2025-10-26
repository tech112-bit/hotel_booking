import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { getHotels } from '../app/hotels/getHotels'
import { mockHotels } from '../app/hotels/mockData'

describe('getHotels', () => {
  const originalFetch = global.fetch

  beforeEach(() => {
    vi.resetAllMocks()
    process.env.NEXT_PUBLIC_USE_MOCK_DATA = 'false'
    process.env.USE_MOCK_DATA = 'false'
  })

  afterEach(() => {
    global.fetch = originalFetch
  })

  it('returns hotels when backend responds with data', async () => {
    const payload = {
      hotels: [
        { id: '1', name: 'Sample Hotel', city: 'Kigali', address: '123 Main' },
      ],
    }

    global.fetch = vi.fn().mockResolvedValue({
      ok: true,
      status: 200,
      json: async () => payload,
    } as unknown as Response)

    const result = await getHotels()
    expect(result.hotels).toHaveLength(1)
    expect(result.error).toBeUndefined()
    expect(result.usingMockData).toBe(false)
  })

  it('returns error message when backend fails', async () => {
    global.fetch = vi.fn().mockResolvedValue({
      ok: false,
      status: 500,
    } as unknown as Response)

    const result = await getHotels()
    expect(result.hotels).toHaveLength(mockHotels.length)
    expect(result.usingMockData).toBe(true)
    expect(result.error).toContain('Backend responded with 500')
  })

  it('returns network error message when fetch throws', async () => {
    global.fetch = vi.fn().mockRejectedValue(new Error('Network down'))

    const result = await getHotels()
    expect(result.hotels).toHaveLength(mockHotels.length)
    expect(result.usingMockData).toBe(true)
    expect(result.error).toBe('Network down')
  })

  it('short-circuits to mock data when mock flag is enabled', async () => {
    process.env.NEXT_PUBLIC_USE_MOCK_DATA = 'true'
    const spy = vi.fn()
    global.fetch = spy as unknown as typeof global.fetch
    const result = await getHotels()
    expect(result.hotels).toHaveLength(mockHotels.length)
    expect(result.usingMockData).toBe(true)
    expect(spy).not.toBeCalled()
  })
})
