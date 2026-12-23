import { type Preferences, parsePreferences } from './options'

const fallback: Preferences = { locale: 'pt-BR', theme: 'blue', mode: 'system' }

it('keeps what the person chose', () => {
  const saved = JSON.stringify({ locale: 'es', theme: 'plum', mode: 'dark' })
  expect(parsePreferences(saved, fallback)).toEqual({ locale: 'es', theme: 'plum', mode: 'dark' })
})

it.each([null, '', '{broken', '[]', 'null', '{"locale":"xx","theme":"neon","mode":1}'])(
  'falls back with %j',
  (saved) => {
    expect(parsePreferences(saved, fallback)).toEqual(fallback)
  },
)
