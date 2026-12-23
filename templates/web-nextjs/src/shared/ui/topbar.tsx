'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { type ReactNode, useEffect, useRef } from 'react'
import { Icon, type IconName } from './icon'

export interface Page {
  href: string
  label: string
  icon: IconName
}

interface Props {
  name: string
  /** What the menu is, for screen readers. */
  label: string
  pages: Page[]
  children: ReactNode
}

export function Topbar({ name, label: menu, pages, children }: Props) {
  const pathname = usePathname()
  const nav = useRef<HTMLElement>(null)

  // On a phone the menu scrolls sideways. The current page is always in view.
  useEffect(() => {
    const current = pathname && nav.current?.querySelector('[aria-current=page]')
    if (current) current.scrollIntoView({ block: 'nearest', inline: 'center' })
  }, [pathname])

  return (
    <header className="mx-auto flex w-full max-w-7xl flex-wrap items-center gap-x-6 gap-y-1 px-5 pt-4 lg:px-10 lg:pt-6">
      <Link
        href="/"
        className="flex min-h-11 min-w-11 items-center rounded-control font-bold font-display text-lg tracking-tight"
      >
        {name}
      </Link>
      <nav
        ref={nav}
        aria-label={menu}
        className="-mx-5 order-last flex w-screen gap-1 overflow-x-auto px-5 py-1 lg:order-none lg:mx-0 lg:w-auto lg:p-0"
      >
        {pages.map(({ href, label, icon }) => (
          <Link
            key={href}
            href={href}
            aria-current={pathname === href ? 'page' : undefined}
            className="flex min-h-11 shrink-0 items-center gap-2 rounded-control px-3 text-muted transition-colors hover:bg-soft hover:text-ink active:bg-line aria-[current=page]:bg-soft aria-[current=page]:font-semibold aria-[current=page]:text-ink sm:px-4"
          >
            <Icon name={icon} className="size-5" />
            {label}
          </Link>
        ))}
      </nav>
      {children}
    </header>
  )
}
