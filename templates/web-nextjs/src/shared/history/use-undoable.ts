'use client'

import { useCallback, useEffect, useState } from 'react'

interface Change<State> {
  id: number
  message: string
  before: State
}

/** Any state whose changes can be undone, with the notice that offers it. Ctrl+Z also works. */
export function useUndoable<State>(initial: State) {
  const [state, setState] = useState(initial)
  const [changes, setChanges] = useState<Change<State>[]>([])
  const [notice, setNotice] = useState<Change<State> | null>(null)

  const apply = useCallback(
    (next: State, message: string) => {
      const change = { id: Date.now(), message, before: state }
      setState(next)
      setChanges((previous) => [...previous, change])
      setNotice(change)
    },
    [state],
  )

  const undo = useCallback(() => {
    const last = changes.at(-1)
    if (!last) return
    setState(last.before)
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

  return { state, apply, undo, notice, closeNotice }
}
