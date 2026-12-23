'use server'

import { cookies } from 'next/headers'
import { THEME_COOKIE } from './theme'

const ONE_YEAR = 31_536_000

export async function chooseTheme(form: FormData): Promise<void> {
  const theme = form.get('theme') === 'dark' ? 'dark' : 'light'
  const store = await cookies()
  store.set(THEME_COOKIE, theme, { maxAge: ONE_YEAR, sameSite: 'lax', httpOnly: true })
}
