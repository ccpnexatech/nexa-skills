'use client'

import { useSyncExternalStore } from 'react'

const format = (value: string, timeZone?: string) =>
  new Intl.DateTimeFormat('pt-BR', { dateStyle: 'medium', timeStyle: 'short', timeZone }).format(
    new Date(value),
  )

const subscribe = () => () => undefined

/** Shows UTC in the server HTML and the visitor's timezone after hydration. */
export function LocalTime({ value }: { value: string }) {
  const text = useSyncExternalStore(
    subscribe,
    () => format(value),
    () => `${format(value, 'UTC')} UTC`,
  )
  return <time dateTime={value}>{text}</time>
}
