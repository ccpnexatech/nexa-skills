// Usage: node trio.mjs <background> <solid> <highlight>   (hex colors)
//        node trio.mjs --from <solid>                     (suggests trios for one solid)
const HEX = /^#?([0-9a-f]{6})$/i
const toLinear = (v) => (v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4)
const toGamma = (v) => (v <= 0.0031308 ? 12.92 * v : 1.055 * v ** (1 / 2.4) - 0.055)
const times = (matrix, v) => matrix.map((row) => row.reduce((sum, n, i) => sum + n * v[i], 0))

function parse(text) {
  const match = HEX.exec(text ?? '')
  if (!match) fail(`"${text}" is not a hex color such as #1b2a8f`)
  return [0, 2, 4].map((i) => toLinear(parseInt(match[1].slice(i, i + 2), 16) / 255))
}

function fail(message) {
  process.stderr.write(`${message}\nUsage: node trio.mjs <background> <solid> <highlight> | --from <solid>\n`)
  process.exit(1)
}

// OKLab, by Björn Ottosson: https://bottosson.github.io/posts/oklab/
const RGB_TO_LMS = [
  [0.4122214708, 0.5363325363, 0.0514459929],
  [0.2119034982, 0.6806995451, 0.1073969566],
  [0.0883024619, 0.2817188376, 0.6299787005],
]
const LMS_TO_LAB = [
  [0.2104542553, 0.793617785, -0.0040720468],
  [1.9779984951, -2.428592205, 0.4505937099],
  [0.0259040371, 0.7827717662, -0.808675766],
]
const LAB_TO_LMS = [
  [1, 0.3963377774, 0.2158037573],
  [1, -0.1055613458, -0.0638541728],
  [1, -0.0894841775, -1.291485548],
]
const LMS_TO_RGB = [
  [4.0767416621, -3.3077115913, 0.2309699292],
  [-1.2684380046, 2.6097574011, -0.3413193965],
  [-0.0041960863, -0.7034186147, 1.7076147010],
]
const toLab = (rgb) => times(LMS_TO_LAB, times(RGB_TO_LMS, rgb).map(Math.cbrt))
const fromLab = (lab) => times(LMS_TO_RGB, times(LAB_TO_LMS, lab).map((v) => v ** 3))
const toLch = ([l, a, b]) => ({
  l,
  c: Math.hypot(a, b),
  h: ((Math.atan2(b, a) * 180) / Math.PI + 360) % 360,
})

function fromLch(l, c, h) {
  const angle = (h * Math.PI) / 180
  // Lower the chroma until the color exists on screen, and keep hue and lightness.
  for (let chroma = c; chroma >= 0; chroma -= 0.002) {
    const rgb = fromLab([l, chroma * Math.cos(angle), chroma * Math.sin(angle)])
    if (rgb.every((v) => v >= -0.0005 && v <= 1.0005)) return rgb.map((v) => Math.min(1, Math.max(0, v)))
  }
  return [0, 0, 0]
}

const toHex = (rgb) =>
  `#${rgb.map((v) => Math.round(toGamma(v) * 255).toString(16).padStart(2, '0')).join('')}`
const luminance = ([r, g, b]) => 0.2126 * r + 0.7152 * g + 0.0722 * b
const distance = (one, other) => Math.hypot(...toLab(one).map((v, i) => v - toLab(other)[i]))

function contrast(one, other) {
  const [dim, bright] = [luminance(one), luminance(other)].sort((x, y) => x - y)
  return (bright + 0.05) / (dim + 0.05)
}

// Full color blindness, by Machado, Oliveira and Fernandes (2009), on linear RGB.
const VISION = {
  protanopia: [
    [0.152286, 1.052583, -0.204868],
    [0.114503, 0.786281, 0.099216],
    [-0.003882, -0.048116, 1.051998],
  ],
  deuteranopia: [
    [0.367322, 0.860646, -0.227968],
    [0.280085, 0.672501, 0.047413],
    [-0.01182, 0.04294, 0.968881],
  ],
  tritanopia: [
    [1.255528, -0.076749, -0.178779],
    [-0.078411, 0.930809, 0.147602],
    [0.004733, 0.691367, 0.3039],
  ],
}
const see = (matrix, rgb) => times(matrix, rgb).map((v) => Math.min(1, Math.max(0, v)))

const gap = (one, other) => Math.abs(((one - other + 540) % 360) - 180)
const relation = (degrees) =>
  degrees < 20 ? 'same hue'
  : degrees < 65 ? 'neighbors'
  : degrees < 110 ? 'a quarter turn'
  : degrees < 150 ? 'split complement'
  : 'complement'

function check(background, solid, highlight) {
  const [bg, main, pop] = [background, solid, highlight].map((color) => toLch(toLab(color)))
  const tests = [
    ['solid on background', contrast(solid, background), 4.5, ':1'],
    ['highlight on background', contrast(highlight, background), 3, ':1'],
    ['highlight on solid', contrast(highlight, solid), 3, ':1'],
    ['highlight is the most vivid', pop.c / Math.max(main.c, 0.001), 1.15, 'x'],
    ...Object.entries(VISION).map(([name, matrix]) => [
      name,
      Math.min(
        distance(see(matrix, highlight), see(matrix, solid)),
        distance(see(matrix, highlight), see(matrix, background)),
      ),
      0.2,
      '',
    ]),
  ]
  return { colors: { background: bg, solid: main, highlight: pop }, tests }
}

function report(background, solid, highlight) {
  const { colors, tests } = check(background, solid, highlight)
  const lines = Object.entries(colors).map(([name, { l, c, h }], i) => {
    const hex = toHex([background, solid, highlight][i])
    return `${name.padEnd(11)} ${hex}  L ${l.toFixed(2)}  C ${c.toFixed(3)}  H ${h.toFixed(0)}`
  })
  const { solid: main, highlight: pop } = colors
  lines.push('', main.c < 0.03 ? 'harmony      neutral solid, contrast of saturation'
    : `harmony      ${relation(gap(main.h, pop.h))}, ${gap(main.h, pop.h).toFixed(0)} degrees apart`, '')
  for (const [name, value, least, unit] of tests) {
    lines.push(`${name.padEnd(28)} ${value.toFixed(2)}${unit} ${value >= least ? 'ok' : `FAILS ${least}${unit}`}`)
  }
  process.stdout.write(`${lines.join('\n')}\n`)
  return tests.every(([, value, least]) => value >= least)
}

function suggest(solid) {
  const { c, h } = toLch(toLab(solid))
  const background = fromLch(0.965, Math.min(0.02, c), h)
  for (const [name, turn] of [['complement', 180], ['split', 150], ['split', -150], ['neighbor', 45], ['neighbor', -45]]) {
    // The lightness where the highlight reads on both the background and the solid.
    let best
    for (let l = 0.45; l <= 0.75; l += 0.01) {
      const highlight = fromLch(l, 0.24, h + turn)
      const worst = Math.min(contrast(highlight, background), contrast(highlight, solid))
      if (!best || worst > best.worst) best = { highlight, worst }
    }
    const { tests } = check(background, solid, best.highlight)
    const failed = tests.filter(([, value, least]) => value < least).map(([test]) => test)
    process.stdout.write(
      `${name.padEnd(11)} ${toHex(background)} ${toHex(solid)} ${toHex(best.highlight)}  ${failed.length ? `fails: ${failed.join(', ')}` : 'ok'}\n`,
    )
  }
}

const args = process.argv.slice(2)
if (args[0] === '--from') suggest(parse(args[1]))
else if (args.length === 3) process.exitCode = report(...args.map(parse)) ? 0 : 1
else fail('Give three colors, or --from and one color.')
