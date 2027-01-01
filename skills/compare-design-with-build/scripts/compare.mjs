// Puts the approved design and the real screen side by side in one page. No dependencies.
// node compare.mjs <design folder> <build folder> <output.html>
// Files pair by name: design/home.png with build/home.png.
import { existsSync, readdirSync, readFileSync, writeFileSync } from 'node:fs'
import { extname, join } from 'node:path'

const [design, build, output] = process.argv.slice(2)
if (!design || !build || !output) {
  console.error('Usage: node compare.mjs <design folder> <build folder> <output.html>')
  process.exit(2)
}

const TYPES = { '.png': 'image/png', '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.webp': 'image/webp' }
const images = (dir) => readdirSync(dir).filter((file) => TYPES[extname(file).toLowerCase()]).sort()
const escape = (text) => text.replace(/[&<>"]/g, (char) => `&#${char.charCodeAt(0)};`)
const source = (dir, file) =>
  `data:${TYPES[extname(file).toLowerCase()]};base64,${readFileSync(join(dir, file)).toString('base64')}`

const wanted = images(design)
const pairs = wanted.filter((file) => existsSync(join(build, file)))
const missing = wanted.filter((file) => !pairs.includes(file))
const extra = images(build).filter((file) => !wanted.includes(file))

const row = (file) => {
  const name = escape(file)
  const before = source(design, file)
  const after = source(build, file)
  return `<section><h2>${name}</h2><div class="row">
<figure><img src="${before}" alt="Design of ${name}"><figcaption>Design</figcaption></figure>
<figure><img src="${after}" alt="Build of ${name}"><figcaption>Build</figcaption></figure>
<figure><div class="diff"><img src="${before}" alt=""><img src="${after}" alt="Difference of ${name}"></div>
<figcaption>Difference: black is equal</figcaption></figure></div></section>`
}
const list = (title, files) =>
  files.length ? `<p><strong>${title}:</strong> ${files.map(escape).join(', ')}</p>` : ''

writeFileSync(
  output,
  `<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width">
<title>Design and build</title><style>
body{font:16px system-ui;margin:24px;background:#f4f4f6;color:#111}
.row{display:flex;flex-wrap:wrap;gap:16px}figure{margin:0;width:min(300px,100%)}
img{width:100%;display:block}.diff{position:relative;isolation:isolate;background:#000}
.diff img+img{position:absolute;inset:0;mix-blend-mode:difference}
</style><h1>${pairs.length} of ${wanted.length} screens</h1>
${list('Without a build picture', missing)}${list('Without a design picture', extra)}
${pairs.map(row).join('\n')}</html>`,
)
console.log(`${pairs.length} pairs, ${missing.length} missing, ${extra.length} extra`)
process.exitCode = missing.length ? 1 : 0
