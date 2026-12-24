import '@fontsource-variable/inter'
import '@fontsource-variable/plus-jakarta-sans'
import type { Metadata } from 'next'
import { readPreferences } from '@/shared/preferences/read'
import { messagesFor, readText } from '@/shared/text/server'
import { TextProvider } from '@/shared/text/text-provider'
import { rememberTour } from '@/shared/tour/actions'
import { GuidedTour } from '@/shared/tour/guided-tour'
import { readSeenTours } from '@/shared/tour/seen'
import { PreferencesMenu } from '@/shared/ui/preferences'
import { Topbar } from '@/shared/ui/topbar'
import { pagesOf, readSystem } from '@/system'
import { toursOf } from '@/system/tours'
import './globals.css'

export async function generateMetadata(): Promise<Metadata> {
  const { name, description } = await readSystem()
  return {
    metadataBase: new URL(process.env.SITE_URL ?? 'http://localhost:3001'),
    title: { default: name, template: `%s | ${name}` },
    description,
  }
}

export default async function RootLayout({ children }: LayoutProps<'/'>) {
  const [{ locale, theme, mode }, system, { t }, seen] = await Promise.all([
    readPreferences(),
    readSystem(),
    readText(),
    readSeenTours(),
  ])

  return (
    <html lang={locale} data-mode={mode} data-color={theme ?? system.theme}>
      <body>
        <TextProvider locale={locale} messages={await messagesFor(locale)}>
          <a
            href="#content"
            className="sr-only z-50 rounded-control bg-action px-4 py-3 text-on-action focus:not-sr-only focus:fixed focus:top-4 focus:left-4"
          >
            {t('action.skip')}
          </a>
          <Topbar
            name={system.name}
            label={t('nav.main')}
            pages={pagesOf(system, t('nav.dashboard'))}
          >
            <div className="ml-auto flex items-center gap-1">
              <GuidedTour tours={toursOf({ t })} seen={seen} onSeen={rememberTour} />
              <PreferencesMenu systemTheme={system.theme} />
            </div>
          </Topbar>
          <main id="content" className="mx-auto w-full max-w-7xl px-5 pt-6 pb-12 lg:px-10">
            {children}
            <p className="mt-10 text-muted text-sm">{t('app.sample')}</p>
          </main>
        </TextProvider>
      </body>
    </html>
  )
}
