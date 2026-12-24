'use client'

import { useRouter } from 'next/navigation'
import { startTransition } from 'react'
import { useText } from '@/shared/text/text-provider'
import { Button } from '@/shared/ui/button'

export default function ErrorPage({ reset }: { error: Error; reset: () => void }) {
  const { t } = useText()
  const router = useRouter()

  /** The data comes from the server, so drawing the same page again would only repeat the problem. */
  const retry = () =>
    startTransition(() => {
      router.refresh()
      reset()
    })

  return (
    <div className="py-16">
      <h1 className="text-2xl font-semibold">{t('page.failed')}</h1>
      <p className="mt-3 mb-6 text-muted">{t('page.failedHint')}</p>
      <Button onClick={retry}>{t('action.retry')}</Button>
    </div>
  )
}
