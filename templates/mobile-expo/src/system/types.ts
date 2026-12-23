import type { Theme } from '@/design/palette'
import type { Locale } from '@/design/text'
import type { Attention } from '@/features/attention/model'
import type { Board } from '@/features/board/model'
import type { Kpi, Ranking, Trend } from '@/features/metrics/model'
import type { Records } from '@/features/records/model'

/** Everything that changes from one kind of system to another. Leave out the screens it has not. */
export interface System {
  name: string
  description: string
  /** Used until the person chooses another one. */
  theme: Theme
  dashboard: { attention: Attention; kpis: Kpi[]; trend: Trend; ranking: Ranking }
  records?: Records
  board?: Board
  /** The weekly plan needs a wide screen, so only the web shows it. */
  plan?: unknown
  /** The only screen already connected to the API. */
  bookings?: { label: string; title: string; hint: string }
}

/** One sentence in every language. */
export type Texts = Record<Locale, string>

/** The same shape, where each text is either one string or one per language. */
export type Localized<Value> = Value extends string
  ? Value | Texts
  : Value extends (infer Item)[]
    ? Localized<Item>[]
    : Value extends object
      ? { [Key in keyof Value]: Localized<Value[Key]> }
      : Value
