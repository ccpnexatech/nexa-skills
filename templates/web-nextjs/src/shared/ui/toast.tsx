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
      className="fixed inset-x-4 bottom-6 z-40 mx-auto flex w-fit max-w-[calc(100%-2rem)] items-center gap-4 rounded-full bg-ink py-2 pr-2 pl-6 text-page shadow-card transition-[translate,opacity] duration-200 starting:translate-y-4 starting:opacity-0"
    >
      <span role="status">{message}</span>
      <button
        type="button"
        onClick={onUndo}
        className="min-h-11 rounded-full bg-accent px-6 font-semibold text-on-accent transition-transform active:scale-95"
      >
        Desfazer
      </button>
    </div>
  )
}
