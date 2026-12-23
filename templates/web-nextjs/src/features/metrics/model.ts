import type { Text, Unit } from '@/design/text'

export interface Kpi {
  label: string
  unit: Unit
  current: number
  previous: number
  goal: number
  /** For measures where a drop is good, such as missed appointments. */
  lowerIsBetter?: boolean
}

export interface Trend {
  subject: string
  /** Completes the headline: "Sexta concentrou 27% das vendas". */
  noun: string
  unit: Unit
  /** Names of the two series. */
  periods: { current: string; previous: string }
  points: Point[]
}

export interface Ranking {
  subject: string
  unit: Unit
  bars: Bar[]
}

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

/** Whether the number respects the goal, for "at least" and for "at most". */
export function goalState({ current, goal, lowerIsBetter, unit }: Kpi, { t, short }: Text) {
  const values = { goal: short(goal, unit) }
  if (lowerIsBetter) {
    return current <= goal
      ? { met: true, text: t('metrics.limitMet', values) }
      : { met: false, text: t('metrics.limitMissed', values) }
  }
  return current >= goal
    ? { met: true, text: t('metrics.goalMet', values) }
    : { met: false, text: t('metrics.goalMissed', values) }
}

export function formatDelta(delta: number | null, { t }: Text): string {
  if (delta === null) return t('metrics.noChange')
  const sign = delta > 0 ? '+' : delta < 0 ? '−' : ''
  return `${sign}${Math.abs(delta)}%`
}

/** The reading, not the axis: which point led and its share. */
export function peakHeadline({ points, noun }: Trend, { t }: Text): string {
  const total = points.reduce((sum, { current }) => sum + current, 0)
  if (total === 0) return t('metrics.noData')
  const peak = points.reduce((best, point) => (point.current > best.current ? point : best))
  return t('metrics.peak', {
    label: peak.label,
    share: Math.round((peak.current / total) * 100),
    noun,
  })
}

/** Names who leads, including ties. */
export function rankingHeadline({ bars, unit }: Ranking, { t, short, locale }: Text): string {
  const top = Math.max(...bars.map(({ value }) => value))
  const names = bars.filter(({ value }) => value === top).map(({ label }) => label)
  if (names.length === bars.length) return t('metrics.tie')
  return t('metrics.leads', {
    n: names.length,
    names: new Intl.ListFormat(locale).format(names),
    value: short(top, unit),
  })
}

/** Curve that passes through every point without inventing peaks between them. */
export function smoothPath(points: [number, number][]): string {
  const slopes = points.slice(1).map(([x, y], index) => {
    const [fromX, fromY] = points[index] as [number, number]
    return (y - fromY) / (x - fromX)
  })
  const tangent = (index: number) => {
    const before = slopes[index - 1]
    const after = slopes[index]
    if (before === undefined || after === undefined || before * after <= 0) return 0
    return (2 * before * after) / (before + after)
  }
  return points
    .map(([x, y], index) => {
      const previous = points[index - 1]
      if (!previous) return `M${x} ${y}`
      const third = (x - previous[0]) / 3
      const leave = previous[1] + tangent(index - 1) * third
      return `C${previous[0] + third} ${leave} ${x - third} ${y - tangent(index) * third} ${x} ${y}`
    })
    .join('')
}

/** Rounds the top of the axis up to a value that divides evenly into the ticks. */
export function axisTicks(values: number[], count = 4): number[] {
  const max = Math.max(...values, 1)
  const rough = max / count
  const magnitude = 10 ** Math.floor(Math.log10(rough))
  const step = ([1, 2, 5, 10].find((factor) => factor * magnitude >= rough) ?? 10) * magnitude
  return Array.from({ length: Math.ceil(max / step) + 1 }, (_, index) => index * step)
}
