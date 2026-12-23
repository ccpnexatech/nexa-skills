import { MESSAGES } from './messages.js'

type Locale = keyof typeof MESSAGES

const DEFAULT: Locale = 'pt-BR'
const LOCALES = Object.keys(MESSAGES) as Locale[]

/** Chooses by the Accept-Language header, in the order of its weights: "fr, en;q=0.8" gives "en". */
export function pickLocale(header = ''): Locale {
  const wanted = header
    .split(',')
    .map((part) => {
      const [tag = '', weight] = part.trim().split(';q=')
      return { language: tag.slice(0, 2).toLowerCase(), weight: Number(weight ?? 1) }
    })
    .sort((one, other) => other.weight - one.weight)

  for (const { language } of wanted) {
    const found = LOCALES.find((locale) => locale.startsWith(language) && language !== '')
    if (found) return found
  }
  return DEFAULT
}

export function messageFor(code: string, locale: Locale): string {
  const messages: Record<string, string> = MESSAGES[locale]
  return messages[code] ?? MESSAGES[locale].UNKNOWN
}
