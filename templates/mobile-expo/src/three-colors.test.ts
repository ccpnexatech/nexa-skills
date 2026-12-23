import { readdirSync, readFileSync } from 'node:fs'
import { join } from 'node:path'

const COLOR_VALUE = /#[0-9a-f]{3,8}\b|\b(?:rgba?|hsla?)\(/gi
const read = (file: string) => readFileSync(file, 'utf8').match(COLOR_VALUE) ?? []

it('uses three colors, declared once in tailwind.config.js', () => {
  const sources = readdirSync('src', { recursive: true, encoding: 'utf8' }).filter(
    (file) => /\.tsx?$/.test(file) && !file.includes('.test.'),
  )

  expect(read('tailwind.config.js')).toHaveLength(3)
  expect(sources.flatMap((file) => read(join('src', file)))).toEqual([])
})
