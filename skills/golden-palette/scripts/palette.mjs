// Usage: node palette.mjs <hue 0-360> <saturation 0-100> <brightness 0-100>
const [h, s, b] = process.argv.slice(2).map(Number)
const valid = [h, s, b].every(Number.isFinite) && s >= 0 && s <= 100 && b >= 0 && b <= 100
if (!valid) {
  process.stderr.write('Usage: node palette.mjs <hue 0-360> <saturation 0-100> <brightness 0-100>\n')
  process.exit(1)
}

function fromHsb(hue, saturation, brightness) {
  const channel = (offset) => {
    const k = (offset + (((hue % 360) + 360) % 360) / 60) % 6
    return (brightness / 100) * (1 - (saturation / 100) * Math.max(0, Math.min(k, 4 - k, 1)))
  }
  return [channel(5), channel(3), channel(1)]
}

// An exact half goes down, as in the reference example (178.5 is b2). The small
// margin absorbs floating point noise.
const toHex = (color) =>
  `#${color.map((v) => Math.ceil(v * 255 - 0.5 - 1e-6).toString(16).padStart(2, '0')).join('')}`

function luminance(color) {
  const [r, g, bl] = color.map((v) => (v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4))
  return 0.2126 * r + 0.7152 * g + 0.0722 * bl
}

function contrast(one, other) {
  const [dim, bright] = [luminance(one), luminance(other)].sort((x, y) => x - y)
  return (bright + 0.05) / (dim + 0.05)
}

// Green reads as "done". When the accent lands on it, the same angle goes to the other side.
const before = (h - 137.5 + 360) % 360
const accent = before > 90 && before < 170 ? (h + 137.5) % 360 : before

const colors = {
  primary: fromHsb(h, s, b),
  accent: fromHsb(accent, s, 95),
  light: fromHsb(h, 61.8, 81),
  dark: fromHsb(h, s, b * 0.382),
}
const pairs = [
  ['white on primary', [1, 1, 1], colors.primary],
  ['dark on accent', colors.dark, colors.accent],
  ['dark on white', colors.dark, [1, 1, 1]],
]

const lines = Object.entries(colors).map(([name, color]) => `${name.padEnd(8)} ${toHex(color)}`)
lines.push('')
for (const [name, text, background] of pairs) {
  const ratio = contrast(text, background)
  lines.push(`${name.padEnd(17)} ${ratio.toFixed(1)}:1 ${ratio >= 4.5 ? 'ok' : 'FAILS 4.5:1'}`)
}
process.stdout.write(`${lines.join('\n')}\n`)
