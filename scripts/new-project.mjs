// Creates a project from a template, with the matching skills. No dependencies.
// Usage: node scripts/new-project.mjs <template> <folder> [--system <kind>]
import {
  cpSync,
  existsSync,
  mkdirSync,
  readdirSync,
  readFileSync,
  rmSync,
  writeFileSync,
} from 'node:fs'
import { basename, dirname, join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const templatesDir = join(root, 'templates')
const skillsDir = join(root, 'skills')
const templates = readdirSync(templatesDir)
const SKIPPED = new Set(['node_modules', 'vendor', 'dist', '.next', '.expo', '.git', '.env', '.env.local'])

const EVERY_PROJECT = [
  'audit-verify-explain',
  'create-project-history',
  'iterate-until-verified',
  'publish-project-to-github',
  'workflow-ship-change',
]
const STACK_SKILL = {
  'mobile-expo': 'mobile-expo-feature',
  'web-nextjs': 'nextjs-feature',
  'backend-laravel': 'laravel-use-case',
  'backend-nestjs': 'nestjs-use-case',
}
const MOBILE_DESIGN = [
  'animation-systems',
  'audit-ai-design-slop',
  'audit-reference-originality',
  'design-first-ui-prompting',
  'shared-components',
  'golden-palette',
  'no-ai-design-slop',
  'professional-ui',
  'workflow-progress-screenshots',
  'workflow-score-to-target',
]

function skillsFor(template) {
  const stack = STACK_SKILL[template]
  if (template === 'mobile-expo') return [stack, ...EVERY_PROJECT, ...MOBILE_DESIGN]
  if (template !== 'web-nextjs') return [stack, ...EVERY_PROJECT]

  const notForWeb = new Set([...Object.values(STACK_SKILL), 'new-project-from-template'])
  return [stack, ...readdirSync(skillsDir).filter((name) => !notForWeb.has(name))]
}

function fail(message) {
  process.stderr.write(`${message}\n`)
  process.exit(1)
}

function editJson(file, edit) {
  if (!existsSync(file)) return
  const source = readFileSync(file, 'utf8')
  const data = JSON.parse(source)
  edit(data)
  const indent = /^( +)"/m.exec(source)?.[1] ?? '  '
  writeFileSync(file, `${JSON.stringify(data, null, indent)}\n`)
}

const PRESETS = 'src/system/presets'
const systems = readdirSync(join(templatesDir, 'web-nextjs', PRESETS)).map((file) => basename(file, '.ts'))

const args = process.argv.slice(2)
const option = args.indexOf('--system')
const system = option === -1 ? null : (args.splice(option, 2)[1] ?? '')
const [template, folder] = args
if (!templates.includes(template) || !folder) {
  fail(`Usage: node scripts/new-project.mjs <${templates.join('|')}> <folder> [--system ${systems.join('|')}]`)
}
if (system !== null && !['web-nextjs', 'mobile-expo'].includes(template)) {
  fail('--system is only for the web-nextjs and mobile-expo templates.')
}
if (system !== null && !systems.includes(system)) fail(`Choose a system: ${systems.join(', ')}.`)
const target = resolve(folder)
const name = basename(target)
if (!/^[a-z][a-z0-9-]*$/.test(name)) {
  fail('Use lowercase letters, numbers and hyphens in the folder name, starting with a letter.')
}
if (existsSync(target) && readdirSync(target).length > 0) fail(`${target} is not empty.`)

cpSync(join(templatesDir, template), target, {
  recursive: true,
  filter: (source) => !SKIPPED.has(basename(source)),
})

// Keeps one kind of system and leaves the samples of the others behind.
if (system) {
  const index = join(target, 'src/system/index.ts')
  writeFileSync(index, readFileSync(index, 'utf8').replace(/presets\/\w+/, `presets/${system}`))
  for (const other of systems) {
    if (other !== system) rmSync(join(target, PRESETS, `${other}.ts`))
  }
}

const rename = (data) => {
  data.name = name
}
editJson(join(target, 'package.json'), rename)
editJson(join(target, 'package-lock.json'), (lock) => {
  rename(lock)
  rename(lock.packages[''])
})
editJson(join(target, 'composer.json'), (composer) => {
  composer.name = `app/${name}`
})
editJson(join(target, 'app.json'), ({ expo }) => {
  Object.assign(expo, { name, slug: name, scheme: name.replaceAll('-', '') })
  expo.ios.bundleIdentifier = `com.example.${expo.scheme}`
  expo.android.package = `com.example.${expo.scheme}`
})

const skills = skillsFor(template)
const installed = join(target, '.claude', 'skills')
mkdirSync(installed, { recursive: true })
for (const skill of skills) {
  cpSync(join(skillsDir, skill), join(installed, skill), { recursive: true })
}
for (const file of ['LICENSE', 'ATTRIBUTION.md']) cpSync(join(root, file), join(installed, file))

const check =
  template === 'backend-laravel' ? 'composer run setup && composer check' : 'npm install && npm run check'
process.stdout.write(`${name} created with ${skills.length} skills.\nNext: cd ${target} && ${check}\n`)
