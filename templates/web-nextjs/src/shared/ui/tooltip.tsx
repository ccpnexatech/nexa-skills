import type { ReactNode } from 'react'

export interface Anchor {
  /** Viewport coordinates of the point the tooltip describes. */
  x: number
  y: number
  /** Centered above the point, for charts. Otherwise it starts at the point. */
  centered?: boolean
}

/** Fixed, so scrolling containers do not cut it. Flips to stay inside the window. */
export function Tooltip({ anchor, children }: { anchor: Anchor; children: ReactNode }) {
  const nearRight = anchor.x > window.innerWidth - (anchor.centered ? 110 : 260)
  const nearLeft = anchor.x < 110
  const shift = nearRight ? '-100%' : anchor.centered && !nearLeft ? '-50%' : '0'
  const nearTop = anchor.y < 150
  return (
    <div
      role="tooltip"
      style={{
        left: anchor.x,
        top: anchor.y,
        translate: `${shift} ${nearTop ? '1.25rem' : 'calc(-100% - 0.75rem)'}`,
      }}
      className="pointer-events-none fixed z-30 max-w-64 rounded-control bg-ink px-4 py-2 text-page text-sm transition-opacity duration-fast starting:opacity-0"
    >
      {children}
    </div>
  )
}
