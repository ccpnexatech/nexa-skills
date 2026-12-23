'use client'

import { useSyncExternalStore } from 'react'
import { useText } from '../text/text-provider'

const FORMATS = {
  day: { day: '2-digit' },
  month: { month: 'short' },
  time: { weekday: 'long', hour: '2-digit', minute: '2-digit' },
  full: { weekday: 'long', day: 'numeric', month: 'long', hour: '2-digit', minute: '2-digit' },
} satisfies Record<string, Intl.DateTimeFormatOptions>

const subscribe = () => () => undefined

/** UTC in the server HTML, the visitor's timezone after hydration. */
export function LocalTime({
  value,
  part = 'full',
}: {
  value: string
  part?: keyof typeof FORMATS
}) {
  const { date } = useText()
  const shown = useSyncExternalStore(
    subscribe,
    () => date(value, FORMATS[part]),
    () => date(value, { ...FORMATS[part], timeZone: 'UTC' }),
  )
  return <time dateTime={value}>{shown.replace('.', '')}</time>
}
