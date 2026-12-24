import { readdirSync, readFileSync } from 'node:fs'
import { join } from 'node:path'
import { expect, it } from 'vitest'
import portuguese from '@/design/locales/pt-BR.json'
import { PLANS } from './tours'

const code = readdirSync('src', { recursive: true, encoding: 'utf8' })
  .filter((file) => file.endsWith('.tsx'))
  .map((file) => readFileSync(join('src', file), 'utf8'))
  .join('\n')

/** An element renamed or removed breaks here, and not in front of the person. */
it.each(PLANS)('$id: every step has words and an element', ({ id, steps }) => {
  for (const step of steps) {
    expect(portuguese).toHaveProperty([`tour.${id}.${step}`])
    expect(portuguese).toHaveProperty([`tour.${id}.${step}.text`])
    expect(code).toContain(`data-tour="${step}"`)
  }
})
