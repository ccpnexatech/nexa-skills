import type { Text, Unit } from '@/design/text'

export interface Stage {
  id: string
  label: string
}

export interface Card {
  id: string
  title: string
  detail: string
  stage: string
  value: number
}

export interface Board {
  /** Name in the menu. */
  label: string
  /** "{n}" is how many cards are not in the last stage, and "{total}" is their sum. */
  headline: string
  unit: Unit
  stages: Stage[]
  cards: Card[]
}

export function moveCard(cards: Card[], id: string, stage: string): Card[] {
  return cards.map((card) => (card.id === id ? { ...card, stage } : card))
}

export const sumOf = (cards: Card[]) => cards.reduce((sum, { value }) => sum + value, 0)

export function boardHeadline(
  { headline, stages, unit }: Board,
  cards: Card[],
  { short }: Text,
): string {
  const last = stages.at(-1)?.id
  const open = cards.filter(({ stage }) => stage !== last)
  return headline.replace('{n}', String(open.length)).replace('{total}', short(sumOf(open), unit))
}
