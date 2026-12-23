'use client'

import { useUndoable } from '@/shared/history/use-undoable'
import { useText } from '@/shared/text/text-provider'
import { type Move, moveChain, type Task } from './model'

/** The week, with every change ready to be undone. */
export function usePlanner(initial: Task[]) {
  const { t } = useText()
  const history = useUndoable(initial)
  const { state: tasks, apply } = history

  function commitMove(move: Move) {
    if (move.hours !== 0) apply(move.tasks, t('plan.moved', { n: move.moved }))
  }

  function toggleConfirmed(id: string) {
    const target = tasks.find((task) => task.id === id)
    if (!target) return
    const after = tasks.map((task) =>
      task.id === id ? { ...task, confirmed: !task.confirmed } : task,
    )
    const key = target.confirmed ? 'plan.unconfirmed' : 'plan.confirmed'
    apply(after, t(key, { title: target.title }))
  }

  const moveBy = (id: string, hours: number) => commitMove(moveChain(tasks, id, hours))

  return { tasks, history, commitMove, moveBy, toggleConfirmed }
}

export type Planner = ReturnType<typeof usePlanner>
