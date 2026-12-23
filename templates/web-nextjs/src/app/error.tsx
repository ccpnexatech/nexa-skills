'use client'

import { useText } from '@/shared/text/text-provider'
import { Button } from '@/shared/ui/button'

export default function ErrorPage({ reset }: { error: Error; reset: () => void }) {
  const { t } = useText()

  return (
    <div className="py-16">
      <h1 className="text-2xl font-semibold">{t('page.failed')}</h1>
      <p className="mt-3 mb-6 text-muted">{t('page.failedHint')}</p>
      <Button onClick={reset}>{t('action.retry')}</Button>
    </div>
  )
}
