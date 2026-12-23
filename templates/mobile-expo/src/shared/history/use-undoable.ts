import { useCallback, useState } from 'react'

interface Notice<State> {
  id: number
  message: string
  before: State
}

/** A state whose last change can be undone, with the notice that offers it. */
export function useUndoable<State>(initial: State) {
  const [state, setState] = useState(initial)
  const [notice, setNotice] = useState<Notice<State> | null>(null)

  const apply = (next: State, message: string) => {
    setNotice({ id: Date.now(), message, before: state })
    setState(next)
  }
  const undo = () => {
    if (notice) setState(notice.before)
    setNotice(null)
  }
  const closeNotice = useCallback(() => setNotice(null), [])

  return { state, apply, undo, notice, closeNotice }
}
