"use client"

import { useForm } from 'react-hook-form'
import { useCancelBooking } from '../../lib/hooks/useCancelBooking'

type CancelBookingForm = {
  bookingId: string
  reason?: string
}

export default function CancelBookingCard() {
  const cancelBooking = useCancelBooking()
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<CancelBookingForm>({
    defaultValues: {
      bookingId: '',
      reason: '',
    },
  })

  const onSubmit = handleSubmit(async (values) => {
    await cancelBooking.mutateAsync({
      bookingId: values.bookingId.trim(),
      reason: values.reason?.trim() || undefined,
    })
  })

  const resetForm = () => {
    cancelBooking.reset()
    reset()
  }

  const errorMessage =
    cancelBooking.error && cancelBooking.error instanceof Error
      ? cancelBooking.error.message
      : cancelBooking.error && typeof cancelBooking.error === 'object' && 'message' in cancelBooking.error
      ? String((cancelBooking.error as { message?: unknown }).message)
      : cancelBooking.error
      ? 'Unable to cancel booking. Please try again.'
      : null

  return (
    <aside className="h-fit rounded-2xl border border-slate-800 bg-slate-900/60 p-5 shadow-lg shadow-slate-950/30">
      <h2 className="text-lg font-semibold text-white">Cancel a booking</h2>
      <p className="mt-2 text-sm text-slate-300">
        Enter a booking reference to trigger the cancellation workflow. This calls the PHP backend and unlocks room
        inventory instantly.
      </p>
      {cancelBooking.isSuccess ? (
        <div className="mt-4 space-y-3 rounded-lg border border-green-500/40 bg-green-900/20 px-4 py-3 text-sm text-green-100">
          <p className="font-semibold text-white">Booking cancelled</p>
          <p>
            {cancelBooking.data?.booking?.id
              ? `Reservation ${cancelBooking.data.booking.id} is now marked as ${cancelBooking.data.booking.status ?? 'cancelled'}.`
              : 'The reservation has been cancelled.'}
          </p>
          <button
            type="button"
            onClick={resetForm}
            className="inline-flex items-center justify-center rounded-md border border-slate-700 px-3 py-1.5 text-xs font-semibold text-slate-200 transition hover:border-slate-500 hover:text-white"
          >
            Cancel another booking
          </button>
        </div>
      ) : (
        <form className="mt-4 space-y-3" onSubmit={onSubmit}>
          <label className="flex flex-col gap-1 text-sm">
            <span className="text-xs font-semibold uppercase tracking-[0.28em] text-indigo-300">
              Booking reference
            </span>
            <input
              type="text"
              {...register('bookingId', { required: 'Booking reference is required' })}
              placeholder="e.g. BK-123456"
              className="rounded-md border border-slate-700 bg-slate-900 px-3 py-2 text-sm text-white outline-none focus:border-indigo-400"
            />
            {errors.bookingId && (
              <span className="text-xs text-red-300">{errors.bookingId.message}</span>
            )}
          </label>
          <label className="flex flex-col gap-1 text-sm">
            <span className="text-xs font-semibold uppercase tracking-[0.28em] text-indigo-300">
              Cancellation reason (optional)
            </span>
            <textarea
              {...register('reason')}
              rows={3}
              placeholder="Share context for analytics or downstream notifications."
              className="rounded-md border border-slate-700 bg-slate-900 px-3 py-2 text-sm text-white outline-none focus:border-indigo-400"
            />
          </label>
          {errorMessage && (
            <div className="rounded-md border border-red-500/40 bg-red-900/30 px-3 py-2 text-xs text-red-200">
              {errorMessage}
            </div>
          )}
          <button
            type="submit"
            disabled={cancelBooking.isPending}
            className="inline-flex w-full items-center justify-center rounded-md bg-indigo-500 px-4 py-2 text-sm font-semibold text-white transition hover:bg-indigo-400 focus-visible:outline focus-visible:outline-2 focus-visible:outline-indigo-300 disabled:cursor-not-allowed disabled:bg-indigo-500/60"
          >
            {cancelBooking.isPending ? 'Cancelling...' : 'Cancel booking'}
          </button>
        </form>
      )}
    </aside>
  )
}
