import { cache } from 'react'
import { readPreferences } from '@/shared/preferences/read'
import type { Page } from '@/shared/ui/topbar'
import { localize } from './localize'
import system from './presets/sales'
import type { System } from './types'

/** The system of this project, in the language of the person. */
export const readSystem = cache(async (): Promise<System> => {
  const { locale } = await readPreferences()
  return localize(system, locale)
})

/** The menu shows only the screens this system has. */
export function pagesOf({ records, board, plan, bookings }: System, dashboard: string): Page[] {
  const pages: (Page | false | undefined)[] = [
    { href: '/', label: dashboard, icon: 'panel' },
    records && { href: '/cadastros', label: records.label, icon: 'records' },
    board && { href: '/quadro', label: board.label, icon: 'board' },
    plan && { href: '/planejamento', label: plan.label, icon: 'plan' },
    bookings && { href: '/agendamentos', label: bookings.label, icon: 'calendar' },
  ]
  return pages.filter((page) => !!page)
}
