import { act, cleanup, fireEvent, render, screen } from '@testing-library/react'
import { afterEach, beforeEach, expect, it, vi } from 'vitest'
import portuguese from '@/design/locales/pt-BR.json'
import { TextProvider } from '../text/text-provider'
import { GuidedTour } from './guided-tour'
import { seenFrom, withSeen } from './seen-cookie'

const place = vi.hoisted(() => ({ pathname: '/' }))
vi.mock('next/navigation', () => ({ usePathname: () => place.pathname }))

const step = (target: string) => ({ target, title: `Título ${target}`, text: `Texto ${target}` })
const tours = [
  { id: 'first', path: '/', steps: ['a', 'missing', 'b'].map(step) },
  { id: 'inside', path: '/x/*', steps: [step('a')] },
]

function open(seen: string[] = []) {
  const onSeen = vi.fn(async () => undefined)
  render(
    <TextProvider locale="pt-BR" messages={portuguese}>
      <p data-tour="a" />
      <p data-tour="b" />
      <GuidedTour tours={tours} seen={seen} onSeen={onSeen} />
    </TextProvider>,
  )
  act(() => vi.advanceTimersByTime(1000))
  return onSeen
}
const press = (name: string) => fireEvent.click(screen.getByRole('button', { name }))

beforeEach(() => {
  vi.useFakeTimers()
  place.pathname = '/'
  // jsdom draws nothing and does not open dialogs.
  Element.prototype.getClientRects = () => [new DOMRect(0, 0, 10, 10)] as unknown as DOMRectList
  Element.prototype.scrollIntoView = () => undefined
  window.scrollBy = () => undefined
  HTMLDialogElement.prototype.showModal = function open() {
    this.open = true
  }
  HTMLDialogElement.prototype.close = function close() {
    this.open = false
    this.dispatchEvent(new Event('close'))
  }
})
afterEach(() => {
  cleanup()
  vi.useRealTimers()
})

it('opens by itself the first time, leaves out what is not on the screen and is remembered', () => {
  const onSeen = open()
  expect(screen.getByText('1 de 2')).toBeDefined()
  press('Continuar')
  expect(screen.getByText('Título b')).toBeDefined()
  press('Entendi')
  expect(screen.queryByText('Título b')).toBeNull()
  expect(onSeen).toHaveBeenCalledExactlyOnceWith('first')
})

it('skipping counts as seen, and the button brings it back', () => {
  const onSeen = open()
  press('Pular')
  expect(onSeen).toHaveBeenCalledWith('first')
  press('Mostrar o passo a passo desta tela')
  expect(screen.getByText('Título a')).toBeDefined()
})

it('does not open by itself for who has seen it, nor exist where there is no tour', () => {
  open(['first'])
  expect(screen.queryByRole('dialog')).toBeNull()
  cleanup()
  place.pathname = '/other'
  open()
  expect(screen.queryByRole('button')).toBeNull()
})

it('remembers only names of tours', () => {
  expect(withSeen('dashboard', 'records')).toBe('dashboard.records')
  expect(withSeen('dashboard', 'dashboard')).toBe('dashboard')
  expect(seenFrom('ok.<script>..x y')).toEqual(['ok'])
})
