import '@fontsource-variable/schibsted-grotesk'
import type { Metadata } from 'next'
import { Sidebar } from '@/shared/ui/sidebar'
import './globals.css'

export const metadata: Metadata = {
  metadataBase: new URL(process.env.SITE_URL ?? 'http://localhost:3001'),
  title: { default: 'Agenda', template: '%s | Agenda' },
  description: 'Planeje a semana, acompanhe os indicadores e receba reservas.',
}

export default function RootLayout({ children }: LayoutProps<'/'>) {
  return (
    <html lang="pt-BR">
      <body className="lg:flex">
        <Sidebar />
        <main className="mx-auto w-full min-w-0 max-w-7xl px-4 py-6 lg:px-8 lg:py-8">
          {children}
        </main>
      </body>
    </html>
  )
}
