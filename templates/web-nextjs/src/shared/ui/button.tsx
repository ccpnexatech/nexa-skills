import type { ComponentProps } from 'react'
import { Icon, type IconName } from './icon'

/** One "action" or "accent" per section. Everything else is quiet. */
const LOOKS = {
  action: 'bg-action text-on-action hover:opacity-90',
  accent: 'bg-accent text-on-accent hover:opacity-90',
  quiet: 'bg-soft text-ink hover:bg-line',
  plain: 'text-muted hover:bg-soft hover:text-ink',
} as const

interface Props extends ComponentProps<'button'> {
  look?: keyof typeof LOOKS
  icon?: IconName
}

export function Button({
  look = 'action',
  icon,
  type = 'button',
  className = '',
  children,
  ...button
}: Props) {
  return (
    <button
      type={type}
      className={`inline-flex min-h-12 items-center justify-center gap-2 rounded-control px-5 font-semibold transition-[scale,opacity,background-color] active:scale-97 disabled:cursor-progress disabled:opacity-60 ${LOOKS[look]} ${className}`}
      {...button}
    >
      {icon ? <Icon name={icon} /> : null}
      {children}
    </button>
  )
}
