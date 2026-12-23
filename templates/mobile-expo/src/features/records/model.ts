import type { Text, Unit } from '@/design/text'
import type { Tone } from '@/shared/ui/status'

export interface Field {
  key: string
  label: string
  /** For numbers and dates (2026-12-23). Text needs no unit. */
  unit?: Unit | 'date'
}

export interface RecordStatus {
  id: string
  label: string
  /** Used in the filter: "Ativos". */
  plural: string
  tone: Tone
}

export interface RecordRow {
  id: string
  name: string
  detail: string
  status: string
  values: Record<string, string | number>
}

export interface Records {
  /** Name in the menu. */
  label: string
  title: string
  hint: string
  /** Header of the first column: "Cliente". */
  singular: string
  searchLabel: string
  fields: Field[]
  statuses: RecordStatus[]
  rows: RecordRow[]
}

const plain = (text: string) =>
  text
    .normalize('NFD')
    .replaceAll(/[\u0300-\u036f]/g, '')
    .toLowerCase()

/** Finds by name or detail, without caring about accents or capitals. */
export function searchRows(rows: RecordRow[], text: string): RecordRow[] {
  const wanted = plain(text.trim())
  return rows.filter(({ name, detail }) => plain(`${name} ${detail}`).includes(wanted))
}

export function formatField(
  { key, unit }: Field,
  row: RecordRow,
  { t, exact, date }: Text,
): string {
  const value = row.values[key]
  if (value === undefined) return t('records.missing')
  if (typeof value === 'number') return exact(value, unit === 'date' ? 'count' : (unit ?? 'count'))
  // A day has no timezone: read and written in UTC, it never becomes the day before.
  return unit === 'date' && value.includes('-') ? date(value, { timeZone: 'UTC' }) : value
}
