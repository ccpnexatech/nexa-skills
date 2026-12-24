'use client'

import { useUndoable } from '@/shared/history/use-undoable'
import { Button } from '@/shared/ui/button'
import { Icon } from '@/shared/ui/icon'
import { UndoNotice } from '@/shared/ui/toast'
import { type Attention, attentionHeadline } from '../model'

/** The protagonist of the first screen: what needs a person now, and the button that solves it. */
export function AttentionCard({ attention }: { attention: Attention }) {
  const history = useUndoable(attention.items)
  const [next, ...others] = history.state

  return (
    <section data-tour="attention" className="rounded-card border border-line bg-soft p-6 sm:p-8">
      <h1 className="font-semibold text-2xl">
        {attentionHeadline(attention, history.state.length)}
      </h1>
      <div className="mt-6 flex min-h-14 flex-wrap items-center justify-between gap-x-8 gap-y-4">
        {next ? (
          <>
            <p>
              <strong className="block font-semibold text-lg">{next.title}</strong>
              <span className="mt-1 block text-muted">{next.detail}</span>
            </p>
            <Button
              icon="check"
              onClick={() => history.apply(others, `${next.title}: ${attention.solved}.`)}
            >
              {attention.action}
            </Button>
          </>
        ) : (
          <p className="flex items-center gap-4 text-lg">
            <span className="grid size-12 shrink-0 place-items-center rounded-control bg-action text-on-action">
              <Icon name="check" drawn className="size-7" />
            </span>
            {attention.done}
          </p>
        )}
      </div>
      <UndoNotice history={history} />
    </section>
  )
}
