'use client'

import { useEffect, useRef, useState } from 'react'

interface Props {
  message: string
  onUndo: () => void
  onClose: () => void
}

const DURATION_MS = 8_000

/** Closes by itself, but waits while the pointer or the focus is on it. */
export function UndoToast({ message, onUndo, onClose }: Props) {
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
      className="fixed inset-x-4 bottom-4 z-40 mx-auto flex w-fit max-w-[calc(100%-2rem)] items-center gap-4 rounded-md bg-ink py-1.5 pr-1.5 pl-4 text-night shadow-2xl"
    >
      <span role="status">{message}</span>
      <button
        type="button"
        onClick={onUndo}
        className="min-h-9 rounded-sm bg-night px-3 font-semibold text-accent"
      >
        Desfazer
      </button>
    </div>
  )
}
