'use client'

import { useCallback, useEffect, useState } from 'react'
import { describeMove, type Move, moveChain, type Task } from './model'

interface Change {
  id: number
  message: string
  before: Task[]
}

/** Keeps the week and the changes that can be undone, most recent last. */
export function usePlanner(initial: Task[]) {
  const [tasks, setTasks] = useState(initial)
  const [changes, setChanges] = useState<Change[]>([])
  const [notice, setNotice] = useState<Change | null>(null)

  const apply = useCallback((before: Task[], after: Task[], message: string) => {
    const change = { id: Date.now(), message, before }
    setTasks(after)
    setChanges((previous) => [...previous, change])
    setNotice(change)
  }, [])

  const commitMove = useCallback(
    (move: Move) => {
      if (move.hours !== 0) apply(tasks, move.tasks, describeMove(move))
    },
    [apply, tasks],
  )

  const moveBy = (id: string, hours: number) => commitMove(moveChain(tasks, id, hours))

  function toggleConfirmed(id: string) {
    const target = tasks.find((task) => task.id === id)
    if (!target) return
    const after = tasks.map((task) =>
      task.id === id ? { ...task, confirmed: !task.confirmed } : task,
    )
    const state = target.confirmed ? 'voltou para a confirmar' : 'confirmada'
    apply(tasks, after, `${target.title}: ${state}.`)
  }

  const undo = useCallback(() => {
    const last = changes.at(-1)
    if (!last) return
    setTasks(last.before)
    setChanges(changes.slice(0, -1))
    setNotice(null)
  }, [changes])

  useEffect(() => {
    function handleKeyDown(event: KeyboardEvent) {
      const typing = event.target instanceof HTMLInputElement
      const shortcut = (event.ctrlKey || event.metaKey) && !event.shiftKey && event.key === 'z'
      if (!shortcut || typing) return
      event.preventDefault()
      undo()
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [undo])

  const closeNotice = useCallback(() => setNotice(null), [])

  return { tasks, notice, closeNotice, commitMove, moveBy, toggleConfirmed, undo }
}

export type Planner = ReturnType<typeof usePlanner>
