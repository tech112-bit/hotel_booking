import { useMutation, UseMutationOptions } from '@tanstack/react-query'
import {
  createBooking,
  CreateBookingPayload,
  CreateBookingResponse,
} from '../api/bookings'

export function useCreateBooking(
  options?: UseMutationOptions<CreateBookingResponse, unknown, CreateBookingPayload>
) {
  return useMutation<CreateBookingResponse, unknown, CreateBookingPayload>({
    mutationFn: createBooking,
    ...options,
  })
}
