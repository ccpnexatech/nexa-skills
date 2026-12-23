'use client'

import { useEffect, useRef, useState } from 'react'
import { useText } from '../text/text-provider'
import { Button } from './button'

interface Undoable {
  notice: { id: number; message: string } | null
  undo: () => void
  closeNotice: () => void
}

/** The notice of a useUndoable state. */
export function UndoNotice({ history }: { history: Undoable }) {
  const { notice, undo, closeNotice } = history
  if (!notice) return null
  return <UndoToast key={notice.id} message={notice.message} onUndo={undo} onClose={closeNotice} />
}

interface Props {
  message: string
  onUndo: () => void
  onClose: () => void
}

const DURATION_MS = 8_000

/** Closes by itself, but waits while the pointer or the focus is on it. */
function UndoToast({ message, onUndo, onClose }: Props) {
  const { t } = useText()
  const [held, setHeld] = useState(false)
  const close = useRef(onClose)

  useEffect(() => {
    close.current = onClose
  }, [onClose])

  useEffect(() => {
    if (held) return
    const timer = setTimeout(() => close.current(), DURATION_MS)
    return () => clearTimeout(timer)
  }, [held])

  return (
    // biome-ignore lint/a11y/noStaticElementInteractions: pausing the timer is not an action
    <div
      onPointerEnter={() => setHeld(true)}
      onPointerLeave={() => setHeld(false)}
      onFocus={() => setHeld(true)}
      onBlur={() => setHeld(false)}
      className="fixed inset-x-4 bottom-6 z-40 mx-auto flex w-fit max-w-lg items-center gap-4 rounded-card bg-ink py-2 pr-2 pl-5 text-page [--focus:var(--page)] transition-[translate,opacity] duration-base starting:translate-y-4 starting:opacity-0"
    >
      <span role="status">{message}</span>
      <Button look="accent" icon="undo" onClick={onUndo}>
        {t('action.undo')}
      </Button>
    </div>
  )
}
