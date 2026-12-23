import type { Theme } from '@/design/palette'
import { isLocale, type Locale } from '@/design/text'
import themes from '@/design/themes.json'

export const MODES = ['system', 'light', 'dark'] as const
export type ModeChoice = (typeof MODES)[number]

export const THEME_IDS = Object.keys(themes) as Theme[]

export interface Preferences {
  locale: Locale
  theme: Theme
  mode: ModeChoice
}

/** Reads what was saved. Anything we do not know, from an old version for example, is ignored. */
export function parsePreferences(saved: string | null, fallback: Preferences): Preferences {
  const values = readObject(saved)
  return {
    locale: isLocale(values.locale) ? values.locale : fallback.locale,
    theme: THEME_IDS.find((id) => id === values.theme) ?? fallback.theme,
    mode: MODES.find((id) => id === values.mode) ?? fallback.mode,
  }
}

function readObject(saved: string | null): Record<string, unknown> {
  try {
    const value: unknown = JSON.parse(saved ?? '{}')
    return typeof value === 'object' && value !== null ? { ...value } : {}
  } catch {
    return {}
  }
}
