export interface Point {
  label: string
  current: number
  previous: number
}

export interface Bar {
  label: string
  value: number
}

/** Change in percent, rounded. Null when there is nothing to compare with. */
export function percentDelta(current: number, previous: number): number | null {
  return previous === 0 ? null : Math.round(((current - previous) / previous) * 100)
}

export function formatDelta(delta: number | null): string {
  if (delta === null) return 'sem comparação'
  const sign = delta > 0 ? '+' : delta < 0 ? '−' : ''
  return `${sign}${Math.abs(delta)}%`
}

/** Rounds the top of the axis up to a value that divides evenly into the ticks. */
export function axisTicks(values: number[], count = 4): number[] {
  const max = Math.max(...values, 1)
  const rough = max / count
  const magnitude = 10 ** Math.floor(Math.log10(rough))
  const step = ([1, 2, 5, 10].find((factor) => factor * magnitude >= rough) ?? 10) * magnitude
  return Array.from({ length: Math.ceil(max / step) + 1 }, (_, index) => index * step)
}
