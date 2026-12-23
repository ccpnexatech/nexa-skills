import { cookies } from 'next/headers'

/** "system" follows the device until the visitor chooses. */
export type Theme = 'system' | 'light' | 'dark'

export const THEME_COOKIE = 'theme'

/** Read on the server, so the page is painted once, in the right theme. */
export async function readTheme(): Promise<Theme> {
  const saved = (await cookies()).get(THEME_COOKIE)?.value
  return saved === 'light' || saved === 'dark' ? saved : 'system'
}
