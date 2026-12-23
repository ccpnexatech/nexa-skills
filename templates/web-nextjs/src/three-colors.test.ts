import { readdirSync, readFileSync } from 'node:fs'
import { join } from 'node:path'
import { expect, it } from 'vitest'

const COLOR_VALUE = /#[0-9a-f]{3,8}\b|\b(?:rgba?|hsla?|hwb|lab|lch|oklab|oklch)\(/gi
const files = readdirSync('src', { recursive: true, encoding: 'utf8' })
  .filter((file) => /\.(css|tsx?)$/.test(file) && !file.includes('.test.'))
  .map((file) => ({ file, text: readFileSync(join('src', file), 'utf8') }))

it('uses three colors, declared once in globals.css', () => {
  const found = files.flatMap(({ file, text }) =>
    (text.match(COLOR_VALUE) ?? []).map((color) => `${file.replaceAll('\\', '/')} ${color}`),
  )

  expect(found).toHaveLength(3)
  expect(found.every((entry) => entry.startsWith('app/globals.css #'))).toBe(true)
})
