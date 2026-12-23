'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import type { ReactNode } from 'react'

const PAGES = [
  { href: '/', label: 'Painel' },
  { href: '/reservas', label: 'Reservas' },
]

/** Side column on wide screens, bar at the top on small ones. */
export function Sidebar({ children }: { children: ReactNode }) {
  const pathname = usePathname()

  return (
    <header className="flex flex-wrap items-center gap-x-2 gap-y-2 px-5 pt-5 lg:sticky lg:top-0 lg:h-dvh lg:w-56 lg:shrink-0 lg:flex-col lg:flex-nowrap lg:items-stretch lg:gap-8 lg:px-5 lg:py-10">
      <Link
        href="/"
        className="flex min-h-11 items-center rounded-control font-bold font-display text-lg tracking-tight lg:px-4"
      >
        Agenda
      </Link>
      <nav aria-label="Principal" className="flex gap-1 lg:flex-1 lg:flex-col">
        {PAGES.map(({ href, label }) => (
          <Link
            key={href}
            href={href}
            aria-current={pathname === href ? 'page' : undefined}
            className="flex min-h-11 items-center rounded-control px-3 text-muted lg:px-4 transition-colors hover:bg-soft hover:text-ink active:bg-line aria-[current=page]:bg-soft aria-[current=page]:font-semibold aria-[current=page]:text-ink"
          >
            {label}
          </Link>
        ))}
      </nav>
      {children}
    </header>
  )
}
