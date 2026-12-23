'use server'

import { cookies } from 'next/headers'
import { readTheme, THEME_COOKIE } from './theme'

const ONE_YEAR = 31_536_000

export async function toggleTheme(): Promise<void> {
  const next = (await readTheme()) === 'dark' ? 'light' : 'dark'
  const store = await cookies()
  store.set(THEME_COOKIE, next, { maxAge: ONE_YEAR, sameSite: 'lax', httpOnly: true })
}
