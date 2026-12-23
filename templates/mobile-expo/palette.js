/**
 * Golden palette: choose the main color in HSB and the rest is calculated.
 * Every surface, line and text tone is a mix of the four colors and white.
 */
const MAIN = { h: 170, s: 0.6, b: 0.5 }

function fromHsb(hue, saturation, brightness) {
  const channel = (offset) => {
    const k = (offset + (((hue % 360) + 360) % 360) / 60) % 6
    return brightness * (1 - saturation * Math.max(0, Math.min(k, 4 - k, 1))) * 255
  }
  return [channel(5), channel(3), channel(1)]
}

function goldenPalette({ h, s, b }) {
  return {
    primary: fromHsb(h, s, b),
    accent: fromHsb(h - 137.5, s, 0.95),
    light: fromHsb(h, 0.618, 0.81),
    dark: fromHsb(h, s, b * 0.382),
  }
}

const WHITE = [255, 255, 255]
const hex = (color) =>
  `#${color.map((value) => Math.round(value).toString(16).padStart(2, '0')).join('')}`
const tint = (color, amount) =>
  hex(color.map((value, index) => value * amount + WHITE[index] * (1 - amount)))

const { primary, accent, light, dark } = goldenPalette(MAIN)

const colors = {
  transparent: 'transparent',
  page: tint(light, 0.09),
  surface: tint(light, 0.015),
  soft: tint(light, 0.18),
  line: tint(dark, 0.45),
  ink: hex(dark),
  muted: tint(dark, 0.74),
  action: hex(primary),
  accent: hex(accent),
  'on-action': hex(WHITE),
  'accent-soft': tint(accent, 0.28),
}

module.exports = { MAIN, colors, goldenPalette }
