"use client"

import { useEffect, useMemo, useRef, useState } from 'react'

type DatePickerProps = {
  label: string
  value?: string
  onChange: (value: string) => void
  minDate?: Date
  disabledDate?: (date: Date) => boolean
  placeholder?: string
  error?: string
  highlightRange?: { start?: string; end?: string }
  placement?: 'left' | 'right'
}

const DAYS_IN_WEEK = 7
const WEEKDAY_LABELS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']

function normalize(date: Date): Date {
  const copy = new Date(date)
  copy.setHours(0, 0, 0, 0)
  return copy
}

function toISODate(date: Date): string {
  return date.toISOString().slice(0, 10)
}

function parseISODate(value?: string): Date | null {
  if (!value) {
    return null
  }
  const parsed = new Date(`${value}T00:00:00`)
  return Number.isNaN(parsed.getTime()) ? null : parsed
}

function getMonthMatrix(activeMonth: Date): Date[] {
  const startOfMonth = new Date(activeMonth.getFullYear(), activeMonth.getMonth(), 1)
  const startDay = startOfMonth.getDay()
  const firstCellDate = new Date(startOfMonth)
  firstCellDate.setDate(startOfMonth.getDate() - startDay)

  const cells: Date[] = []
  for (let index = 0; index < 6 * DAYS_IN_WEEK; index += 1) {
    const day = new Date(firstCellDate)
    day.setDate(firstCellDate.getDate() + index)
    cells.push(day)
  }

  return cells
}

const displayFormatter = new Intl.DateTimeFormat('en-US', {
  day: 'numeric',
  month: 'short',
  year: 'numeric',
})

const monthFormatter = new Intl.DateTimeFormat('en-US', {
  month: 'long',
  year: 'numeric',
})

export default function DatePicker({
  label,
  value,
  onChange,
  minDate,
  disabledDate,
  placeholder = 'Select date',
  error,
  highlightRange,
  placement = 'left',
}: DatePickerProps) {
  const [isOpen, setIsOpen] = useState(false)
  const selectedDate = useMemo(() => parseISODate(value), [value])
  const normalizedMinDate = useMemo(() => (minDate ? normalize(minDate) : undefined), [minDate])
  const containerRef = useRef<HTMLDivElement | null>(null)
  const initialMonth = useMemo(() => selectedDate ?? normalizedMinDate ?? new Date(), [selectedDate, normalizedMinDate])
  const [visibleMonth, setVisibleMonth] = useState<Date>(normalize(initialMonth))

  useEffect(() => {
    setVisibleMonth(normalize(initialMonth))
  }, [initialMonth])

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setIsOpen(false)
      }
    }

    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside)
      return () => document.removeEventListener('mousedown', handleClickOutside)
    }
    return undefined
  }, [isOpen])

  const days = useMemo(() => getMonthMatrix(visibleMonth), [visibleMonth])

  const goToPreviousMonth = () => {
    setVisibleMonth((current) => {
      const next = new Date(current)
      next.setMonth(current.getMonth() - 1)
      return normalize(next)
    })
  }

  const goToNextMonth = () => {
    setVisibleMonth((current) => {
      const next = new Date(current)
      next.setMonth(current.getMonth() + 1)
      return normalize(next)
    })
  }

  const handleSelect = (date: Date) => {
    onChange(toISODate(date))
    setIsOpen(false)
  }

  const startHighlight = useMemo(() => parseISODate(highlightRange?.start), [highlightRange?.start])
  const endHighlight = useMemo(() => parseISODate(highlightRange?.end), [highlightRange?.end])

  const renderDay = (date: Date) => {
    const sameMonth = date.getMonth() === visibleMonth.getMonth()
    const normalizedDate = normalize(date)
    const isSelected = selectedDate ? normalize(selectedDate).getTime() === normalizedDate.getTime() : false
    const isDisabled =
      (normalizedMinDate && normalizedDate.getTime() < normalizedMinDate.getTime()) ||
      (disabledDate ? disabledDate(normalizedDate) : false)
    const isWithinRange =
      startHighlight &&
      endHighlight &&
      normalizedDate.getTime() >= normalize(startHighlight).getTime() &&
      normalizedDate.getTime() <= normalize(endHighlight).getTime()
    const isRangeEdge =
      (startHighlight && normalizedDate.getTime() === normalize(startHighlight).getTime()) ||
      (endHighlight && normalizedDate.getTime() === normalize(endHighlight).getTime())

    return (
      <button
        key={date.toISOString()}
        type="button"
        onClick={() => handleSelect(normalizedDate)}
        disabled={isDisabled}
        aria-pressed={isSelected}
        className={[
          'relative h-9 w-9 rounded-md text-sm font-medium transition',
          sameMonth ? 'text-slate-100' : 'text-slate-500',
          isSelected ? 'bg-indigo-500 text-white shadow-lg shadow-indigo-900/40' : 'hover:bg-slate-800',
          isDisabled ? 'cursor-not-allowed opacity-40 hover:bg-transparent' : '',
          isWithinRange && !isSelected ? 'bg-indigo-500/20 text-indigo-100' : '',
          isRangeEdge && !isSelected ? 'bg-indigo-500/40 text-white' : '',
        ]
          .filter(Boolean)
          .join(' ')}
      >
        {date.getDate()}
      </button>
    )
  }

  return (
    <div className="relative space-y-1" ref={containerRef}>
      <div className="flex flex-col gap-1 text-left">
        <span className="text-xs font-semibold uppercase tracking-[0.28em] text-indigo-300">
          {label}
        </span>
        <button
          type="button"
          onClick={() => setIsOpen((current) => !current)}
          className={[
            'flex w-full items-center justify-between rounded-md border border-slate-700 bg-slate-900 px-3 py-2 text-sm text-white outline-none transition',
            'hover:border-indigo-400 focus-visible:border-indigo-400',
            error ? 'border-red-500/70 focus-visible:border-red-500/70' : '',
          ].join(' ')}
        >
          <span className="text-left">{selectedDate ? displayFormatter.format(selectedDate) : placeholder}</span>
          <span aria-hidden className="text-xs text-slate-400">
            {isOpen ? 'Close' : 'Open'}
          </span>
        </button>
      </div>
      {error ? <p className="text-xs text-red-300">{error}</p> : null}

      {isOpen && (
        <div
          className={[
            'absolute z-20 w-72 rounded-xl border border-slate-700 bg-slate-900 p-4 shadow-lg shadow-slate-950/40',
            placement === 'right' ? 'right-0' : 'left-0',
            'top-full translate-y-2',
          ].join(' ')}
        >
          <div className="mb-3 flex items-center justify-between">
            <button
              type="button"
              onClick={goToPreviousMonth}
              className="rounded-md border border-slate-700 px-2 py-1 text-xs text-slate-200 transition hover:border-slate-500 hover:text-white"
            >
              Prev
            </button>
            <span className="text-sm font-semibold text-white">
              {monthFormatter.format(visibleMonth)}
            </span>
            <button
              type="button"
              onClick={goToNextMonth}
              className="rounded-md border border-slate-700 px-2 py-1 text-xs text-slate-200 transition hover:border-slate-500 hover:text-white"
            >
              Next
            </button>
          </div>
          <div className="grid grid-cols-7 gap-1 text-center text-xs font-medium uppercase tracking-[0.18em] text-slate-400">
            {WEEKDAY_LABELS.map((day) => (
              <span key={day}>{day}</span>
            ))}
          </div>
          <div className="mt-1 grid grid-cols-7 gap-1">
            {days.map((day) => renderDay(day))}
          </div>
        </div>
      )}
    </div>
  )
}
