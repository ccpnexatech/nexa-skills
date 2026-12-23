// Compares the skill chosen for each request with the expected one. No dependencies.
// Usage: node scripts/score-triggers.mjs <answers.json>, with [{ "n": 1, "pick": "gsap" }, ...]
import { readFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const file = process.argv[2]
if (!file) {
  process.stderr.write('Usage: node scripts/score-triggers.mjs <answers.json>\n')
  process.exit(1)
}
const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const cases = JSON.parse(readFileSync(join(root, 'evals/triggers.json'), 'utf8'))
const picks = new Map(JSON.parse(readFileSync(file, 'utf8')).map(({ n, pick }) => [n, pick]))

const misses = cases.flatMap(([request, expected], index) => {
  const pick = picks.get(index + 1)
  return pick === expected ? [] : [`${index + 1}. ${request}\n   expected ${expected}, got ${pick}`]
})
process.stdout.write(`${cases.length - misses.length} of ${cases.length} right\n${misses.join('\n')}\n`)
if (misses.length > 0) process.exitCode = 1
