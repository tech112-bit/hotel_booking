"use client"

import { useEffect, useMemo, useState } from 'react'
import { Controller, useForm } from 'react-hook-form'
import DatePicker from '../../components/DatePicker'
import { useCreateBooking } from '../../../lib/hooks/useCreateBooking'
import type { Room } from '../types'

const currencySettings = {
  USD: { label: 'US Dollar', locale: 'en-US', rate: 1, fractionDigits: 2 },
  MMK: { label: 'Myanmar Kyat', locale: 'my-MM', rate: 2100, fractionDigits: 0 },
  SGD: { label: 'Singapore Dollar', locale: 'en-SG', rate: 1.35, fractionDigits: 2 },
  THB: { label: 'Thai Baht', locale: 'th-TH', rate: 36.5, fractionDigits: 2 },
  MYR: { label: 'Malaysian Ringgit', locale: 'ms-MY', rate: 4.7, fractionDigits: 2 },
  IDR: { label: 'Indonesian Rupiah', locale: 'id-ID', rate: 15500, fractionDigits: 0 },
  PHP: { label: 'Philippine Peso', locale: 'en-PH', rate: 58, fractionDigits: 2 },
  VND: { label: 'Vietnamese Dong', locale: 'vi-VN', rate: 24400, fractionDigits: 0 },
} as const

type SupportedCurrency = keyof typeof currencySettings

const currencyOptions = Object.entries(currencySettings).map(([code, config]) => ({
  code: code as SupportedCurrency,
  label: config.label,
}))

type BookingFormValues = {
  checkIn: string
  checkOut: string
  guests: number
  notes?: string
  currency: SupportedCurrency
}

type RoomBookingCardProps = {
  room: Room
  hotelId: string
  hotelName: string
}

function normalize(date: Date): Date {
  const copy = new Date(date)
  copy.setHours(0, 0, 0, 0)
  return copy
}

function toISODate(date: Date): string {
  return normalize(date).toISOString().slice(0, 10)
}

function addDays(date: Date, amount: number): Date {
  const copy = normalize(date)
  copy.setDate(copy.getDate() + amount)
  return copy
}

export default function RoomBookingCard({ room, hotelId, hotelName }: RoomBookingCardProps) {
  const [isOpen, setIsOpen] = useState(false)
  const createBooking = useCreateBooking()
  const defaultGuests = room.capacity ? Math.min(room.capacity, 2) : 1

  const {
    control,
    register,
    handleSubmit,
    reset,
    setValue,
    watch,
    formState: { errors },
  } = useForm<BookingFormValues>({
    defaultValues: {
      checkIn: '',
      checkOut: '',
      guests: defaultGuests,
      notes: '',
      currency: 'USD' as SupportedCurrency,
    },
  })

  const todayDate = useMemo(() => normalize(new Date()), [])
  const today = toISODate(todayDate)
  const checkInValue = watch('checkIn')
  const checkOutValue = watch('checkOut')
  const checkInDate = useMemo(
    () => (checkInValue ? normalize(new Date(`${checkInValue}T00:00:00`)) : null),
    [checkInValue]
  )
  const checkoutMinDate = useMemo(
    () => addDays(checkInDate ?? todayDate, 1),
    [checkInDate, todayDate]
  )
  const selectedCurrency = (watch('currency') ?? 'USD') as SupportedCurrency

  const currencyInfo = currencySettings[selectedCurrency] ?? currencySettings.USD

  const nightlyRate = typeof room.price === 'number' ? room.price : null
  const convertedRate = nightlyRate !== null ? nightlyRate * currencyInfo.rate : null
  const formattedPrice =
    convertedRate !== null
      ? new Intl.NumberFormat(currencyInfo.locale, {
          style: 'currency',
          currency: selectedCurrency,
          minimumFractionDigits: currencyInfo.fractionDigits,
          maximumFractionDigits: currencyInfo.fractionDigits,
        }).format(convertedRate)
      : 'Contact'

  useEffect(() => {
    if (!checkInDate) {
      return
    }
    const checkInISO = toISODate(checkInDate)
    const nextNight = addDays(checkInDate, 1)
    const nextNightISO = toISODate(nextNight)
    if (!checkOutValue || checkOutValue <= checkInISO) {
      setValue('checkOut', nextNightISO, { shouldValidate: true, shouldDirty: true })
    }
  }, [checkInDate, checkOutValue, setValue])

  const onSubmit = handleSubmit(async (values) => {
    await createBooking.mutateAsync({
      hotelId,
      roomId: room.id,
      checkIn: values.checkIn,
      checkOut: values.checkOut,
      guests: Number(values.guests),
      notes: values.notes || undefined,
      currency: values.currency,
    })
  })

  const dismissSuccess = () => {
    const currentCurrency = (watch('currency') ?? 'USD') as SupportedCurrency
    createBooking.reset()
    reset({
      checkIn: '',
      checkOut: '',
      guests: defaultGuests,
      notes: '',
      currency: currentCurrency,
    })
    setIsOpen(false)
  }

  const errorMessage =
    createBooking.error && createBooking.error instanceof Error
      ? createBooking.error.message
      : createBooking.error && typeof createBooking.error === 'object' && 'message' in createBooking.error
      ? String((createBooking.error as { message?: unknown }).message)
      : createBooking.error
      ? 'Could not create booking. Please try again.'
      : null

  const bookingReference =
    createBooking.data?.booking?.reference ?? createBooking.data?.booking?.id ?? null

  return (
    <article className="flex flex-col gap-4 rounded-2xl border border-slate-800 bg-slate-900/60 p-5 shadow-lg shadow-slate-950/30 sm:flex-row sm:items-center sm:justify-between">
      <div className="max-w-xl space-y-2">
        <h2 className="text-xl font-semibold text-white">{room.room_type ?? `Room ${room.id}`}</h2>
        {room.description && <p className="text-sm text-slate-300">{room.description}</p>}
        <div className="flex flex-wrap gap-3 text-xs text-slate-400">
          {room.capacity && <span>Up to {room.capacity} guests</span>}
          {room.status && <span>Status: {room.status}</span>}
        </div>
      </div>
      <div className="flex w-full flex-col items-start gap-4 sm:w-80 sm:items-end">
        <div className="text-left sm:text-right">
          <p className="text-xs uppercase tracking-[0.34em] text-indigo-300">Nightly rate</p>
          <p className="text-2xl font-semibold text-white">{formattedPrice}</p>
          {nightlyRate !== null && selectedCurrency !== 'USD' && (
            <p className="text-xs text-slate-400">
              Indicative {currencyInfo.label}. Base price{' '}
              {new Intl.NumberFormat('en-US', {
                style: 'currency',
                currency: 'USD',
              }).format(nightlyRate)}
            </p>
          )}
        </div>
        <button
          type="button"
          onClick={() => setIsOpen((value) => !value)}
          className="w-full rounded-md bg-indigo-500 px-4 py-2 text-sm font-semibold text-white transition hover:bg-indigo-400 focus-visible:outline focus-visible:outline-2 focus-visible:outline-indigo-300 sm:w-auto"
        >
          {isOpen ? 'Hide booking form' : 'Start booking'}
        </button>
        {isOpen && (
          <div className="w-full rounded-xl border border-slate-800 bg-slate-950/70 p-4 text-left text-sm text-slate-200">
            {createBooking.isSuccess ? (
              <div className="space-y-3">
                <p className="font-semibold text-white">Booking confirmed!</p>
                <p className="text-slate-300">
                  {bookingReference
                    ? `Reference ${bookingReference} is now reserved.`
                    : 'Your reservation has been created.'}
                </p>
                <button
                  type="button"
                  onClick={dismissSuccess}
                  className="inline-flex items-center justify-center rounded-md border border-slate-700 px-3 py-1.5 text-xs font-semibold text-slate-200 transition hover:border-slate-500 hover:text-white"
                >
                  Close
                </button>
              </div>
            ) : (
              <form className="space-y-3" onSubmit={onSubmit}>
                <div className="grid gap-3 sm:grid-cols-2">
                  <Controller
                    name="checkIn"
                    control={control}
                    rules={{
                      required: 'Check-in date is required',
                      validate: (value) =>
                        !value || value >= today || 'Check-in cannot be in the past',
                    }}
                    render={({ field }) => (
                      <DatePicker
                        label="Check-in"
                        value={field.value}
                        onChange={field.onChange}
                        minDate={todayDate}
                        error={errors.checkIn?.message}
                      />
                    )}
                  />
                  <Controller
                    name="checkOut"
                    control={control}
                    rules={{
                      required: 'Check-out date is required',
                      validate: (value) => {
                        if (!value) {
                          return 'Check-out date is required'
                        }
                        if (checkInValue && value <= checkInValue) {
                          return 'Check-out must be after check-in'
                        }
                        if (value <= today) {
                          return 'Check-out cannot be in the past'
                        }
                        return true
                      },
                    }}
                    render={({ field }) => (
                      <DatePicker
                        label="Check-out"
                        value={field.value}
                        onChange={field.onChange}
                        minDate={checkoutMinDate}
                        disabledDate={(date) => (checkInDate ? date <= checkInDate : false)}
                        highlightRange={{
                          start: watch('checkIn'),
                          end: field.value,
                        }}
                        placement="right"
                        error={errors.checkOut?.message}
                      />
                    )}
                  />
                </div>
                <label className="flex flex-col gap-1">
                  <span className="text-xs font-semibold uppercase tracking-[0.28em] text-indigo-300">
                    Guests
                  </span>
                  <input
                    type="number"
                    min={1}
                    max={room.capacity ?? undefined}
                    {...register('guests', {
                      required: 'Guest count is required',
                      valueAsNumber: true,
                      min: { value: 1, message: 'At least one guest is required' },
                    })}
                    className="rounded-md border border-slate-700 bg-slate-900 px-3 py-2 text-sm text-white outline-none focus:border-indigo-400"
                  />
                  {errors.guests && (
                    <span className="text-xs text-red-300">{errors.guests.message}</span>
                  )}
                </label>
                <label className="flex flex-col gap-1">
                  <span className="text-xs font-semibold uppercase tracking-[0.28em] text-indigo-300">
                    Currency
                  </span>
                  <select
                    {...register('currency')}
                    className="rounded-md border border-slate-700 bg-slate-900 px-3 py-2 text-sm text-white outline-none focus:border-indigo-400"
                  >
                    {currencyOptions.map((option) => (
                      <option key={option.code} value={option.code}>
                        {option.code} - {option.label}
                      </option>
                    ))}
                  </select>
                </label>
                <label className="flex flex-col gap-1">
                  <span className="text-xs font-semibold uppercase tracking-[0.28em] text-indigo-300">
                    Notes (optional)
                  </span>
                  <textarea
                    {...register('notes')}
                    rows={3}
                    placeholder="Let us know about special requests or arrival details."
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
                  disabled={createBooking.isPending}
                  className="inline-flex w-full items-center justify-center rounded-md bg-indigo-500 px-4 py-2 text-sm font-semibold text-white transition hover:bg-indigo-400 focus-visible:outline focus-visible:outline-2 focus-visible:outline-indigo-300 disabled:cursor-not-allowed disabled:bg-indigo-500/60"
                >
                  {createBooking.isPending ? 'Submitting...' : `Book ${hotelName}`}
                </button>
              </form>
            )}
          </div>
        )}
      </div>
    </article>
  )
}
