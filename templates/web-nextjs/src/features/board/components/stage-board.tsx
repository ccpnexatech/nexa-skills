'use client'

import { useEffect, useRef, useState } from 'react'
import { useUndoable } from '@/shared/history/use-undoable'
import { useText } from '@/shared/text/text-provider'
import { Icon } from '@/shared/ui/icon'
import { PageTitle } from '@/shared/ui/page-title'
import { UndoNotice } from '@/shared/ui/toast'
import { type Board, boardHeadline, type Card, moveCard, type Stage, sumOf } from '../model'

/** Cards by stage. Drag with the mouse, or use the arrows by touch and keyboard. */
export function StageBoard({ board }: { board: Board }) {
  const text = useText()
  const { t, short } = text
  const history = useUndoable(board.cards)
  const [over, setOver] = useState<string | null>(null)
  const moved = useRef<string | null>(null)
  const cards = history.state

  // The card is drawn again in the other column, so the focus goes with it.
  useEffect(() => {
    if (!moved.current || cards.length === 0) return
    document.querySelector<HTMLElement>(`[data-card="${moved.current}"] button:enabled`)?.focus()
    moved.current = null
  }, [cards])

  function move(id: string, stage: Stage | undefined) {
    const card = cards.find((candidate) => candidate.id === id)
    if (!card || !stage || card.stage === stage.id) return
    history.apply(
      moveCard(cards, id, stage.id),
      t('board.moved', { title: card.title, stage: stage.label }),
    )
  }

  return (
    <>
      <PageTitle title={boardHeadline(board, cards, text)} hint={t('board.hint')} />
      <div
        data-tour="stages"
        className="-mx-5 flex snap-x scroll-px-5 gap-4 overflow-x-auto px-5 pb-4 lg:mx-0 lg:px-0"
      >
        {board.stages.map((stage, index) => {
          const inStage = cards.filter((card) => card.stage === stage.id)
          return (
            <section
              key={stage.id}
              aria-label={stage.label}
              onDragOver={(event) => {
                event.preventDefault()
                setOver(stage.id)
              }}
              onDragLeave={() => setOver(null)}
              onDrop={(event) => {
                setOver(null)
                move(event.dataTransfer.getData('text/plain'), stage)
              }}
              className={`w-[82%] shrink-0 snap-start rounded-card p-3 transition-colors sm:w-72 lg:w-auto lg:min-w-60 lg:flex-1 ${
                over === stage.id ? 'bg-line' : 'bg-soft'
              }`}
            >
              <h2 className="flex items-baseline justify-between gap-2 px-2 pt-1 pb-3 font-sans font-semibold text-base tracking-normal">
                {stage.label}
                <span className="font-normal text-muted text-sm tabular-nums">
                  {inStage.length}
                  {board.unit === 'count' ? null : ` · ${short(sumOf(inStage), board.unit)}`}
                </span>
              </h2>
              <ul className="min-h-24 space-y-3">
                {inStage.map((card) => (
                  <BoardCard
                    key={card.id}
                    card={card}
                    value={board.unit === 'count' ? null : short(card.value, board.unit)}
                    previous={board.stages[index - 1]}
                    next={board.stages[index + 1]}
                    onMove={(target) => {
                      moved.current = card.id
                      move(card.id, target)
                    }}
                  />
                ))}
              </ul>
            </section>
          )
        })}
      </div>
      <UndoNotice history={history} />
    </>
  )
}

interface CardProps {
  card: Card
  /** Null when the cards are only counted. */
  value: string | null
  previous: Stage | undefined
  next: Stage | undefined
  onMove: (stage: Stage | undefined) => void
}

const arrow =
  'grid size-11 place-items-center rounded-control text-muted transition-[background-color,color,scale] enabled:hover:bg-soft enabled:hover:text-ink enabled:active:scale-95 disabled:cursor-default disabled:opacity-30'

function BoardCard({ card, value, previous, next, onMove }: CardProps) {
  const { t } = useText()
  return (
    <li
      data-card={card.id}
      draggable
      onDragStart={(event) => event.dataTransfer.setData('text/plain', card.id)}
      className="cursor-grab rounded-control border border-line bg-surface p-4 pb-2 active:cursor-grabbing"
    >
      <strong className="block font-semibold">{card.title}</strong>
      <span className="mt-1 block text-muted text-sm">{card.detail}</span>
      <span className="mt-2 flex items-center justify-between">
        <span className="font-semibold tabular-nums">{value}</span>
        <span className="-mr-2 flex">
          <button
            type="button"
            disabled={!previous}
            aria-label={
              previous
                ? t('board.back', { title: card.title, stage: previous.label })
                : t('board.first')
            }
            onClick={() => onMove(previous)}
            className={arrow}
          >
            <Icon name="earlier" />
          </button>
          <button
            type="button"
            disabled={!next}
            aria-label={
              next ? t('board.forward', { title: card.title, stage: next.label }) : t('board.last')
            }
            onClick={() => onMove(next)}
            className={arrow}
          >
            <Icon name="later" />
          </button>
        </span>
      </span>
    </li>
  )
}
