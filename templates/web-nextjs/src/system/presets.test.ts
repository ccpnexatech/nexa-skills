import { readdirSync } from 'node:fs'
import { describe, expect, it } from 'vitest'
import { LOCALES } from '@/design/text'
import { localize } from './localize'
import type { Localized, System } from './types'

const presets = await Promise.all(
  readdirSync('src/system/presets').map(async (file) => {
    const module: { default: Localized<System> } = await import(
      `./presets/${file.replace('.ts', '')}.ts`
    )
    return [file, module.default] as const
  }),
)

describe.each(presets)('%s', (_file, source) => {
  const system = localize(source, 'en')

  it('uses only statuses, stages and tasks that exist', () => {
    const { records, board, plan } = system
    const statuses = records?.statuses.map(({ id }) => id)
    const stages = board?.stages.map(({ id }) => id)
    const tasks = plan?.tasks.map(({ id }) => id)

    for (const { status } of records?.rows ?? []) expect(statuses).toContain(status)
    for (const { stage } of board?.cards ?? []) expect(stages).toContain(stage)
    for (const { after } of plan?.tasks ?? []) if (after) expect(tasks).toContain(after)
  })

  it('fills every field of every record', () => {
    for (const row of system.records?.rows ?? []) {
      expect(Object.keys(row.values)).toEqual(system.records?.fields.map(({ key }) => key))
    }
  })

  it('keeps money in whole cents', () => {
    const values = [
      ...system.dashboard.kpis.flatMap(({ current, previous, goal }) => [current, previous, goal]),
      ...system.dashboard.trend.points.flatMap(({ current, previous }) => [current, previous]),
      ...(system.board?.cards.map(({ value }) => value) ?? []),
    ]
    expect(values.every(Number.isInteger)).toBe(true)
  })

  it('has every text in every language', () => {
    for (const locale of LOCALES) {
      const written = JSON.stringify(localize(source, locale))
      for (const other of LOCALES) expect(written).not.toContain(`"${other}":`)
    }
  })
})
