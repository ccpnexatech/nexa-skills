import '@fontsource-variable/bricolage-grotesque'
import '@fontsource-variable/figtree'
import type { Metadata } from 'next'
import { readTheme } from '@/shared/theme/theme'
import { Sidebar } from '@/shared/ui/sidebar'
import { ThemeSwitch } from '@/shared/ui/theme-switch'
import './globals.css'

export const metadata: Metadata = {
  metadataBase: new URL(process.env.SITE_URL ?? 'http://localhost:3001'),
  title: { default: 'Agenda', template: '%s | Agenda' },
  description: 'Planeje a semana, acompanhe os indicadores e receba reservas.',
}

export default async function RootLayout({ children }: LayoutProps<'/'>) {
  const theme = await readTheme()

  return (
    <html lang="pt-BR" data-theme={theme}>
      <body className="lg:flex">
        <a
          href="#conteudo"
          className="sr-only z-50 rounded-control bg-action px-4 py-3 text-on-action focus:not-sr-only focus:fixed focus:top-4 focus:left-4"
        >
          Pular para o conteúdo
        </a>
        <Sidebar>
          <ThemeSwitch />
        </Sidebar>
        <main
          id="conteudo"
          className="mx-auto w-full min-w-0 max-w-6xl px-5 py-8 lg:px-10 lg:py-10"
        >
          {children}
        </main>
      </body>
    </html>
  )
}
