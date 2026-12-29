// Finds generic interface habits in code and says the file and line. No dependencies.
// Usage: node check-screen.mjs <file or folder> [...]
// To accept one on purpose, write "design-ok: reason" on the same line or on the line above.
import { readdirSync, readFileSync, statSync } from 'node:fs'
import { extname, join } from 'node:path'

const EXTENSIONS = new Set(['.tsx', '.jsx', '.html', '.css', '.vue', '.svelte'])
const SKIPPED = new Set(['node_modules', '.git', '.next', '.expo', 'dist', 'build', 'vendor'])

const RULES = [
  [/transition(-property)?:\s*all\b|\btransition-all\b/, 'animates everything: name the property'],
  [/\btext-\[(\d|1[01])(\.\d+)?px\]|font-?size:\s*['"]?(\d|1[01])(\.\d+)?px|\bfontSize:\s*(\d|1[01])\b/i, 'text below 12 px'],
  [/\b(from|via|to)-(purple|violet|fuchsia|indigo)-\d/, 'purple gradient'],
  [/\bborder-l-(4|8|\[)|border-left:\s*[3-9]px solid/, 'colored strip on the edge of a card'],
  [/\p{Extended_Pictographic}(?!\uFE0E)/u, 'emoji in the interface: use an icon or a word'],
  [/>\s*9:41\s*</, 'painted status bar: the phone draws its own'],
  [/\b(lorem ipsum|dolor sit amet)\b/i, 'filler text'],
  [/>\s*(Get started|Learn more|Submit|Saiba mais|Clique aqui|Enviar)\s*</i, 'button does not say what it does'],
]
// Marks such as (c) and arrows are pictographs for Unicode, but not emoji for the reader.
const NOT_EMOJI = /[©®™↔↕↗↘↩↪▶◀☎✓✔✖]/gu

function* filesIn(path) {
  if (statSync(path).isFile()) {
    yield path
    return
  }
  for (const entry of readdirSync(path, { withFileTypes: true })) {
    if (SKIPPED.has(entry.name)) continue
    const child = join(path, entry.name)
    if (entry.isDirectory()) yield* filesIn(child)
    else if (EXTENSIONS.has(extname(entry.name))) yield child
  }
}

function check(file) {
  const lines = readFileSync(file, 'utf8').split('\n')
  return lines.flatMap((line, index) => {
    if (/design-ok:/.test(line) || /design-ok:/.test(lines[index - 1] ?? '')) return []
    const text = line.replace(NOT_EMOJI, '')
    return RULES.filter(([pattern]) => pattern.test(text)).map(
      ([, message]) => `${file}:${index + 1}  ${message}`,
    )
  })
}

const targets = process.argv.slice(2)
if (targets.length === 0) {
  process.stderr.write('Usage: node check-screen.mjs <file or folder> [...]\n')
  process.exit(2)
}
const files = targets.flatMap((target) => [...filesIn(target)])
const found = files.flatMap(check)
process.stdout.write(`${[...found, `${files.length} files, ${found.length} to look at`].join('\n')}\n`)
if (found.length > 0) process.exitCode = 1
