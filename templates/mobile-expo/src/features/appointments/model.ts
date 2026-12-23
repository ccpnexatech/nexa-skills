import { z } from 'zod'
import type { Text } from '@/design/text'

export const appointmentSchema = z.object({
  id: z.string(),
  customerName: z.string(),
  startsAt: z.iso.datetime({ offset: true }),
})

export type Appointment = z.output<typeof appointmentSchema>

export interface ScheduleInput {
  customerName: string
  startsAt: string
}

const FIRST_HOUR = 8
const LAST_HOUR = 18
const SLOT_MINUTES = 30

/** The days the person can choose, starting today, in the device timezone. */
export function nextDays(now: Date, count: number): Date[] {
  return Array.from(
    { length: count },
    (_, index) => new Date(now.getFullYear(), now.getMonth(), now.getDate() + index),
  )
}

/** Free times of a day: from 8:00 to 18:00, without the past and without what is already booked. */
export function freeSlots(day: Date, now: Date, booked: Appointment[]): Date[] {
  const taken = new Set(booked.map(({ startsAt }) => new Date(startsAt).getTime()))
  const count = ((LAST_HOUR - FIRST_HOUR) * 60) / SLOT_MINUTES
  return Array.from({ length: count }, (_, index) => {
    const minutes = FIRST_HOUR * 60 + index * SLOT_MINUTES
    return new Date(day.getFullYear(), day.getMonth(), day.getDate(), 0, minutes)
  }).filter((slot) => slot > now && !taken.has(slot.getTime()))
}

export const isMorning = (slot: Date) => slot.getHours() < 12

const dayKey = (date: Date) => `${date.getFullYear()}-${date.getMonth()}-${date.getDate()}`

export interface AgendaDay {
  key: string
  day: Date
  appointments: Appointment[]
}

/** The list in the order of time, one group for each day. */
export function groupByDay(appointments: Appointment[]): AgendaDay[] {
  const groups = new Map<string, AgendaDay>()
  const ordered = [...appointments].sort(
    (one, other) => Date.parse(one.startsAt) - Date.parse(other.startsAt),
  )
  for (const appointment of ordered) {
    const day = new Date(appointment.startsAt)
    const key = dayKey(day)
    const group = groups.get(key) ?? { key, day, appointments: [] }
    group.appointments.push(appointment)
    groups.set(key, group)
  }
  return [...groups.values()]
}

/** "Hoje", "Amanhã" or "sexta-feira, 10 de janeiro". */
export function formatDay(day: Date, now: Date, { t, date }: Text): string {
  const [today, tomorrow] = nextDays(now, 2) as [Date, Date]
  if (dayKey(day) === dayKey(today)) return t('day.today')
  if (dayKey(day) === dayKey(tomorrow)) return t('day.tomorrow')
  const name = date(day, { weekday: 'long', day: 'numeric', month: 'long' })
  return name.charAt(0).toUpperCase() + name.slice(1)
}

export const formatTime = (value: Date | string, { date }: Text) =>
  date(value, { hour: '2-digit', minute: '2-digit' })
