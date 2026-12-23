import { useMemo } from 'react'
import { useText } from '@/shared/preferences/preferences-provider'
import { localize } from './localize'
import system from './presets/sales'
import type { System } from './types'

export const DEFAULT_THEME = system.theme

/** The system of this project, in the language of the person. */
export function useSystem(): System {
  const { locale } = useText()
  return useMemo(() => localize(system, locale), [locale])
}
