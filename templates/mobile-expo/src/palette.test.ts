import { readdirSync, readFileSync } from 'node:fs'
import { join } from 'node:path'
import { goldenPalette, MAIN } from '../palette'

type Rgb = number[]

function luminance(color: Rgb): number {
  const [r = 0, g = 0, b = 0] = color.map((value) => {
    const channel = value / 255
    return channel <= 0.04045 ? channel / 12.92 : ((channel + 0.055) / 1.055) ** 2.4
  })
  return 0.2126 * r + 0.7152 * g + 0.0722 * b
}

function contrast(one: Rgb, other: Rgb): number {
  const [dim = 0, bright = 0] = [luminance(one), luminance(other)].sort((a, b) => a - b)
  return (bright + 0.05) / (dim + 0.05)
}

// Half a step of tolerance: 178.5 may be written as b2 or b3.
it.each([
  ['primary', [0, 59, 178]],
  ['accent', [151, 242, 0]],
  ['light', [79, 121, 207]],
  ['dark', [0, 23, 68]],
] as const)('matches the reference example for %s', (name, expected) => {
  goldenPalette({ h: 220, s: 1, b: 0.7 })[name].forEach((value: number, channel: number) => {
    expect(Math.abs(value - (expected[channel] ?? 0))).toBeLessThan(0.51)
  })
})

it('keeps text readable with the chosen main color', () => {
  const { primary, accent, dark } = goldenPalette(MAIN)

  expect(contrast(primary, [255, 255, 255])).toBeGreaterThanOrEqual(4.5)
  expect(contrast(accent, dark)).toBeGreaterThanOrEqual(4.5)
})

it('is the only source of color', () => {
  const literal = /#[0-9a-f]{3,8}\b|\b(?:rgba?|hsla?)\(/gi
  const found = readdirSync('src', { recursive: true, encoding: 'utf8' })
    .filter((file) => /\.tsx?$/.test(file) && !file.includes('.test.'))
    .flatMap((file) => readFileSync(join('src', file), 'utf8').match(literal) ?? [])

  expect(found).toEqual([])
})
