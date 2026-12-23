// Checks every skill: frontmatter, size, links, and JavaScript examples. No dependencies.
import { execFileSync } from 'node:child_process'
import { existsSync, mkdtempSync, readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { dirname, join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const MAX_DESCRIPTION = 1024
const MAX_LINES = 500
const OTHER_ASSISTANTS = /\b(codex|chatgpt|gpt-\d|openai)\b/i

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const skillsDir = join(root, 'skills')
const attribution = readFileSync(join(root, 'ATTRIBUTION.md'), 'utf8')
const problems = []
const temp = mkdtempSync(join(tmpdir(), 'skills-'))

const markdownFiles = (dir) =>
  readdirSync(dir, { recursive: true })
    .filter((file) => file.endsWith('.md'))
    .map((file) => join(dir, file))

function checkFrontmatter(name, text, report) {
  const frontmatter = /^---\n([\s\S]*?)\n---\n/.exec(text)?.[1]
  if (!frontmatter) return report('has no frontmatter')

  const declared = /^name: (.+)$/m.exec(frontmatter)?.[1]
  const description = /^description: "(.+)"$/m.exec(frontmatter)?.[1] ?? ''
  if (declared !== name) report(`name "${declared}" does not match the folder`)
  if (!description) report('needs a description in double quotes on one line')
  if (description.length > MAX_DESCRIPTION) report(`description has ${description.length} characters`)
  if (frontmatter.includes('adapted-from:') && !attribution.includes(`\`${name}\``)) {
    report('is missing from ATTRIBUTION.md')
  }
}

function checkLinks(file, text, report) {
  for (const [, target] of text.matchAll(/\]\(([^)#\s]+)[^)]*\)/g)) {
    if (/^[a-z]+:/.test(target)) continue
    if (!existsSync(resolve(dirname(file), target))) report(`broken link: ${target}`)
  }
}

function checkCode(text, report) {
  let index = 0
  for (const [, code] of text.matchAll(/```js\n([\s\S]*?)```/g)) {
    index += 1
    const file = join(temp, 'example.mjs')
    writeFileSync(file, code)
    try {
      execFileSync(process.execPath, ['--check', file], { stdio: 'pipe' })
    } catch (error) {
      report(`JavaScript example ${index}: ${/SyntaxError.*/.exec(String(error.stderr))?.[0]}`)
    }
  }
}

const names = readdirSync(skillsDir)
for (const name of names) {
  const main = join(skillsDir, name, 'SKILL.md')
  if (!existsSync(main)) {
    problems.push(`${name}: has no SKILL.md`)
    continue
  }
  for (const file of markdownFiles(join(skillsDir, name))) {
    const text = readFileSync(file, 'utf8')
    const report = (message) => problems.push(`${file.slice(skillsDir.length + 1)}: ${message}`)
    if (file === main) {
      checkFrontmatter(name, text, report)
      if (text.split('\n').length > MAX_LINES) report(`has more than ${MAX_LINES} lines`)
    }
    const prose = text.replace(/^  adapted-from:.*$/m, '')
    if (OTHER_ASSISTANTS.test(prose)) report('mentions another assistant')
    checkLinks(file, text, report)
    checkCode(text, report)
  }
}

rmSync(temp, { recursive: true })
if (problems.length > 0) {
  process.stderr.write(`${problems.join('\n')}\n`)
  process.exit(1)
}
process.stdout.write(`${names.length} skills valid\n`)
