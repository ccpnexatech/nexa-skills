// Copies design-system/ into the web and app templates, and its error messages into the APIs. With --check, only says what is different.
import { cpSync, existsSync, mkdirSync, readdirSync, readFileSync, statSync, writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const source = join(root, 'design-system')
const checking = process.argv.includes('--check')

const files = readdirSync(source, { recursive: true }).filter(
  (file) => !file.endsWith('.md') && statSync(join(source, file)).isFile(),
)
const different = ['web-nextjs', 'mobile-expo'].flatMap((template) => {
  const target = join(root, 'templates', template, 'src', 'design')
  const changed = files.filter((file) => {
    const copy = join(target, file)
    return !existsSync(copy) || !readFileSync(copy).equals(readFileSync(join(source, file)))
  })
  if (!checking) for (const file of changed) cpSync(join(source, file), join(target, file))
  return changed.map((file) => `${template}/src/design/${file}`)
})

// The app has the same kinds of system and the same rules as the web, with screens of its own.
const web = join(root, 'templates', 'web-nextjs', 'src')
const twins = [
  'system/localize.ts',
  ...readdirSync(join(web, 'system', 'presets')).map((file) => `system/presets/${file}`),
  ...['attention', 'board', 'metrics', 'records'].map((name) => `features/${name}/model.ts`),
]
for (const file of twins) {
  const copy = join(root, 'templates', 'mobile-expo', 'src', file)
  if (existsSync(copy) && readFileSync(copy).equals(readFileSync(join(web, file)))) continue
  different.push(`mobile-expo/src/${file}`)
  if (checking) continue
  mkdirSync(dirname(copy), { recursive: true })
  cpSync(join(web, file), copy)
}

// The APIs answer with the same sentences the screens show. Only the "error." ones go to them.
const LOCALES = { 'pt-BR': 'pt_BR', en: 'en', es: 'es' }
const messages = Object.fromEntries(
  Object.keys(LOCALES).map((locale) => {
    const all = JSON.parse(readFileSync(join(source, 'locales', `${locale}.json`), 'utf8'))
    return [locale, Object.entries(all).filter(([key]) => key.startsWith('error.'))]
  }),
)
const quote = (text) => `'${text.replaceAll("'", "\\'")}'`
const nest = Object.entries(messages).map(([locale, entries]) => {
  const lines = entries.map(([key, text]) => `    ${key.slice('error.'.length)}: ${quote(text)},`)
  return `  ${locale.includes('-') ? quote(locale) : locale}: {\n${lines.join('\n')}\n  },`
})
const generated = {
  'backend-nestjs/src/shared/infrastructure/messages.ts': `/** Generated from design-system/locales. The same sentences the web and the app show. */
export const MESSAGES = {
${nest.join('\n')}
} as const satisfies Record<string, Record<string, string>>
`,
  ...Object.fromEntries(
    Object.entries(messages).map(([locale, entries]) => [
      `backend-laravel/lang/${LOCALES[locale]}.json`,
      `${JSON.stringify(Object.fromEntries(entries), null, 4)}\n`,
    ]),
  ),
}
for (const [file, content] of Object.entries(generated)) {
  const target = join(root, 'templates', file)
  if (existsSync(target) && readFileSync(target, 'utf8') === content) continue
  different.push(file)
  if (checking) continue
  mkdirSync(dirname(target), { recursive: true })
  writeFileSync(target, content)
}

// The same component has the same name on both sides, so a rule learned in one works in the other.
const SHARED = ['button', 'card', 'field', 'icon', 'notice']
for (const template of ['web-nextjs', 'mobile-expo']) {
  for (const name of SHARED) {
    const file = `${template}/src/shared/ui/${name}.tsx`
    if (existsSync(join(root, 'templates', file))) continue
    process.stderr.write(`Missing shared component: ${file}\n`)
    process.exit(1)
  }
}

if (checking && different.length > 0) {
  process.stderr.write(`Run "node scripts/sync-design-system.mjs". Different:\n${different.join('\n')}\n`)
  process.exit(1)
}
process.stdout.write(`design system: ${checking ? 'everything matches' : `${different.length} files updated`}\n`)
