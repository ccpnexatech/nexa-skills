import { cookies } from 'next/headers'

export type Theme = 'light' | 'dark'

export const THEME_COOKIE = 'theme'

export async function readTheme(): Promise<Theme> {
  return (await cookies()).get(THEME_COOKIE)?.value === 'dark' ? 'dark' : 'light'
}
