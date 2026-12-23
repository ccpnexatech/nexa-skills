'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'

const PAGES = [
  { href: '/', label: 'Painel', icon: 'M3 3h6v8H3zM11 3h6v4h-6zM11 9h6v8h-6zM3 13h6v4H3z' },
  { href: '/reservas', label: 'Reservas', icon: 'M3 5h14v12H3zM3 9h14M7 2v4M13 2v4' },
]

/** Side column on wide screens, bar at the top on small ones. */
export function Sidebar() {
  const pathname = usePathname()

  return (
    <header className="flex items-center gap-6 border-line border-b px-4 py-3 lg:w-52 lg:shrink-0 lg:flex-col lg:items-stretch lg:border-r lg:border-b-0 lg:px-4 lg:py-6">
      <Link href="/" className="font-bold text-lg tracking-tight lg:px-3">
        Agenda
      </Link>
      <nav aria-label="Principal" className="flex gap-1 lg:flex-col">
        {PAGES.map(({ href, label, icon }) => (
          <Link
            key={href}
            href={href}
            aria-current={pathname === href ? 'page' : undefined}
            className="flex min-h-11 items-center gap-3 rounded-md px-3 text-muted transition-colors hover:text-ink aria-[current=page]:bg-raised aria-[current=page]:text-ink"
          >
            <svg viewBox="0 0 20 20" className="size-4 fill-none stroke-current" aria-hidden="true">
              <path d={icon} strokeWidth="1.5" strokeLinejoin="round" />
            </svg>
            {label}
          </Link>
        ))}
      </nav>
    </header>
  )
}
