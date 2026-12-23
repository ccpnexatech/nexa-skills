import type { MouseEvent } from 'react'

/** Two quick clicks on a toggle would select the text around it. */
export function keepSelection(event: MouseEvent) {
  if (event.detail > 1) event.preventDefault()
}
