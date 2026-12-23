import type { Locale } from '@/design/text'
import type { Localized, System } from './types'

function resolve(value: unknown, locale: Locale): unknown {
  if (Array.isArray(value)) return value.map((item) => resolve(item, locale))
  if (typeof value !== 'object' || value === null) return value
  if (locale in value) return Object.entries(value).find(([key]) => key === locale)?.[1]
  return Object.fromEntries(
    Object.entries(value).map(([key, item]) => [key, resolve(item, locale)]),
  )
}

/** The system written in one language. */
export function localize(system: Localized<System>, locale: Locale): System {
  // Localized<System> only adds Texts where System has a string, and resolve removes them all.
  return resolve(system, locale) as System
}
