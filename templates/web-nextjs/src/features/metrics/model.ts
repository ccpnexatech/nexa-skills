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

/** The reading, not the axis: which day led and by how much of the week. */
export function peakHeadline(points: Point[]): string {
  const total = points.reduce((sum, { current }) => sum + current, 0)
  const peak = points.reduce((best, point) => (point.current > best.current ? point : best))
  if (total === 0) return 'Nenhuma reserva nesta semana'
  return `${peak.label} foi o dia mais cheio, com ${Math.round((peak.current / total) * 100)}% das reservas`
}

/** Names whoever carries the most hours, including ties. */
export function loadHeadline(bars: Bar[]): string {
  const top = Math.max(...bars.map(({ value }) => value))
  const names = bars.filter(({ value }) => value === top).map(({ label }) => label)
  if (names.length === bars.length) return 'A carga está igual para todos'
  const list = new Intl.ListFormat('pt-BR').format(names)
  return `${list} ${names.length > 1 ? 'têm' : 'tem'} a maior carga: ${top}h`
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
