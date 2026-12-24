import type { MessageKey, Text } from '@/design/text'
import type { ScreenTour } from '@/shared/tour/guided-tour'

/**
 * The step by step of each screen. A step is the data-tour of an element, and its words are in the language
 * files: "tour.<id>.<step>" and the same key with ".text". A step whose element is not there is left out.
 */
export const PLANS = [
  { id: 'dashboard', path: '/', steps: ['attention', 'kpis', 'trend'] },
  { id: 'records', path: '/cadastros', steps: ['search', 'list'] },
  { id: 'board', path: '/quadro', steps: ['stages'] },
  { id: 'plan', path: '/planejamento', steps: ['week'] },
  { id: 'bookings', path: '/agendamentos', steps: ['form', 'list'] },
] as const

export const toursOf = ({ t }: Pick<Text, 't'>): ScreenTour[] =>
  PLANS.map(({ id, path, steps }) => ({
    id,
    path,
    steps: steps.map((target) => ({
      target,
      title: t(`tour.${id}.${target}` as MessageKey),
      text: t(`tour.${id}.${target}.text` as MessageKey),
    })),
  }))
