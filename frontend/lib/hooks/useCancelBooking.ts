import { useMutation, UseMutationOptions } from '@tanstack/react-query'
import { cancelBooking, CancelBookingResponse } from '../api/bookings'

export type CancelBookingVariables = {
  bookingId: string
  reason?: string
}

export function useCancelBooking(
  options?: UseMutationOptions<CancelBookingResponse, unknown, CancelBookingVariables>
) {
  return useMutation<CancelBookingResponse, unknown, CancelBookingVariables>({
    mutationFn: ({ bookingId, reason }) => cancelBooking(bookingId, reason),
    ...options,
  })
}
