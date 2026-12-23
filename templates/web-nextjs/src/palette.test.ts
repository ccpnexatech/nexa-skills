import { readdirSync, readFileSync } from 'node:fs'
import { join } from 'node:path'
import { describe, expect, it } from 'vitest'

type Rgb = [number, number, number]

function fromHsb(hue: number, saturation: number, brightness: number): Rgb {
  const channel = (offset: number) => {
    const k = (offset + (((hue % 360) + 360) % 360) / 60) % 6
    return brightness * (1 - saturation * Math.max(0, Math.min(k, 4 - k, 1)))
  }
  return [channel(5), channel(3), channel(1)]
}

/** The same formula written in globals.css. */
const palette = (h: number, s: number, b: number) => ({
  primary: fromHsb(h, s, b),
  accent: fromHsb(h - 137.5, s, 0.95),
  light: fromHsb(h, 0.618, 0.81),
  dark: fromHsb(h, s, b * 0.382),
})

function luminance(color: Rgb): number {
  const [r, g, b] = color.map((value) =>
    value <= 0.04045 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4,
  ) as Rgb
  return 0.2126 * r + 0.7152 * g + 0.0722 * b
}

function contrast(one: Rgb, other: Rgb): number {
  const [dim, bright] = [luminance(one), luminance(other)].sort((a, b) => a - b) as [number, number]
  return (bright + 0.05) / (dim + 0.05)
}

const css = readFileSync('src/app/globals.css', 'utf8').replaceAll(/\/\*[\s\S]*?\*\//g, '')
const input = (name: string) => Number(new RegExp(`--${name}: ([\\d.]+);`).exec(css)?.[1])

describe('golden palette', () => {
  // Half a step of tolerance: 178.5 may be written as b2 or b3.
  it.each([
    ['primary', [0, 59, 178]],
    ['accent', [151, 242, 0]],
    ['light', [79, 121, 207]],
    ['dark', [0, 23, 68]],
  ] as const)('matches the reference example for %s', (name, expected) => {
    const color = palette(220, 1, 0.7)[name]

    color.forEach((value, channel) => {
      expect(Math.abs(value * 255 - (expected[channel] ?? 0))).toBeLessThan(0.51)
    })
  })

  it('keeps text readable with the chosen main color', () => {
    const { primary, accent, light, dark } = palette(input('h'), input('s'), input('b'))

    expect(contrast(primary, [1, 1, 1])).toBeGreaterThanOrEqual(4.5)
    expect(contrast(accent, dark)).toBeGreaterThanOrEqual(4.5)
    expect(contrast(light, dark)).toBeGreaterThanOrEqual(4.5)
  })

  it('is the only source of color', () => {
    const literal = /#[0-9a-f]{3,8}\b|\b(?:rgba?|hsla?|hwb|lab|lch|oklab|oklch)\(/gi
    const outside = readdirSync('src', { recursive: true, encoding: 'utf8' })
      .filter((file) => /\.tsx?$/.test(file) && !file.includes('.test.'))
      .flatMap((file) => readFileSync(join('src', file), 'utf8').match(literal) ?? [])

    expect(outside).toEqual([])
    expect(css.match(literal)).toEqual(['hwb(', 'hwb(', 'hwb(', 'hwb('])
  })
})
