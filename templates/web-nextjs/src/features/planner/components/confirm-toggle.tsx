'use client'

import { useState } from 'react'
import { useText } from '@/shared/text/text-provider'
import { Icon } from '@/shared/ui/icon'
import { keepSelection } from '@/shared/ui/keep-selection'
import type { Task } from '../model'

export function ConfirmToggle({ task, onToggle }: { task: Task; onToggle: (id: string) => void }) {
  // The check is drawn for who confirms it, not for every task when the page opens.
  const { t } = useText()
  const [touched, setTouched] = useState(false)

  return (
    <button
      type="button"
      aria-pressed={task.confirmed}
      aria-label={t('plan.isConfirmed', { title: task.title })}
      onMouseDown={keepSelection}
      onClick={() => {
        setTouched(true)
        onToggle(task.id)
      }}
      className="group -mx-2 grid size-11 shrink-0 place-items-center rounded-control"
    >
      <span className="grid size-6 place-items-center rounded-md border-2 border-edge text-on-action transition-[background-color,border-color,scale] group-hover:border-action group-active:scale-90 group-aria-pressed:border-action group-aria-pressed:bg-action">
        {task.confirmed ? <Icon name="check" drawn={touched} className="size-5" /> : null}
      </span>
    </button>
  )
}
