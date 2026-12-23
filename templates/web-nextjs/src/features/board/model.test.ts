import { expect, it } from 'vitest'
import messages from '@/design/locales/pt-BR.json'
import { createText } from '@/design/text'
import { type Board, boardHeadline, type Card, moveCard } from './model'

const card = (id: string, stage: string, value: number): Card => ({
  id,
  stage,
  value,
  title: id,
  detail: '',
})
const board: Board = {
  label: '',
  headline: '{n} abertos, {total}',
  unit: 'hours',
  stages: [
    { id: 'new', label: 'Novo' },
    { id: 'done', label: 'Pronto' },
  ],
  cards: [card('a', 'new', 3), card('b', 'new', 4), card('c', 'done', 9)],
}

it('moves only the chosen card', () => {
  expect(moveCard(board.cards, 'a', 'done').map(({ stage }) => stage)).toEqual([
    'done',
    'new',
    'done',
  ])
})

it('counts what has not reached the last stage', () => {
  expect(boardHeadline(board, board.cards, createText('pt-BR', messages))).toBe('2 abertos, 7h')
})
