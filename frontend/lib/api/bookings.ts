import api from '../api'

const useMockApi =
  (process.env.NEXT_PUBLIC_USE_MOCK_DATA ?? process.env.USE_MOCK_DATA ?? '').toLowerCase() === 'true'

export type CreateBookingPayload = {
  hotelId: string | number
  roomId: string | number
  checkIn: string
  checkOut: string
  guests: number
  notes?: string
  currency?: string
}

export type CreateBookingResponse = {
  booking: {
    id: string | number
    reference?: string
    status?: string
    [key: string]: unknown
  }
}

export async function createBooking(payload: CreateBookingPayload): Promise<CreateBookingResponse> {
  if (useMockApi) {
    await new Promise((resolve) => setTimeout(resolve, 300))
    return {
      booking: {
        id: `mock-${Date.now()}`,
        reference: `DEMO-${Math.random().toString(36).slice(2, 8).toUpperCase()}`,
        status: 'confirmed',
        hotel_id: payload.hotelId,
        room_id: payload.roomId,
        check_in: payload.checkIn,
        check_out: payload.checkOut,
        guests: payload.guests,
        currency: payload.currency ?? 'USD',
      },
    }
  }

  const body = {
    hotel_id: payload.hotelId,
    room_id: payload.roomId,
    check_in: payload.checkIn,
    check_out: payload.checkOut,
    guests: payload.guests,
    notes: payload.notes,
    currency: payload.currency,
  }

  const response = await api.post('/api/v1/bookings', body, { withCredentials: true })
  return response.data as CreateBookingResponse
}

export type CancelBookingResponse = {
  booking: {
    id: string | number
    status?: string
    [key: string]: unknown
  }
}

export async function cancelBooking(
  bookingId: string,
  reason?: string
): Promise<CancelBookingResponse> {
  if (useMockApi) {
    await new Promise((resolve) => setTimeout(resolve, 200))
    return {
      booking: {
        id: bookingId,
        status: 'cancelled',
        reason,
      },
    }
  }

  const response = await api.post(
    `/api/v1/bookings/${bookingId}/cancel`,
    { reason },
    { withCredentials: true }
  )
  return response.data as CancelBookingResponse
}
