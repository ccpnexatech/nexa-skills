import type { ReactNode } from 'react'

export interface Anchor {
  /** Viewport coordinates of the point the tooltip describes. */
  x: number
  y: number
}

/** Fixed, so scrolling containers do not cut it. Flips to stay inside the window. */
export function Tooltip({ anchor, children }: { anchor: Anchor; children: ReactNode }) {
  const nearRight = anchor.x > window.innerWidth - 260
  const nearTop = anchor.y < 150
  return (
    <div
      role="tooltip"
      style={{
        left: anchor.x,
        top: anchor.y,
        translate: `${nearRight ? '-100%' : '0'} ${nearTop ? '1.25rem' : 'calc(-100% - 0.75rem)'}`,
      }}
      className="pointer-events-none fixed z-30 max-w-64 rounded-control bg-surface px-4 py-3 text-sm shadow-card transition-opacity duration-150 starting:opacity-0"
    >
      {children}
    </div>
  )
}
