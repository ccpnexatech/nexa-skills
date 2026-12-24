'use client'

import { useEffect, useRef } from 'react'
import { useText } from '@/shared/text/text-provider'
import { Icon } from '@/shared/ui/icon'
import { Status } from '@/shared/ui/status'
import { formatField, type RecordRow, type Records } from '../model'

interface Props {
  records: Records
  row: RecordRow
  onClose: () => void
}

/** Native dialog: it holds the focus, closes with Esc and gives the focus back. */
export function RecordDetails({ records, row, onClose }: Props) {
  const text = useText()
  const dialog = useRef<HTMLDialogElement>(null)
  const status = records.statuses.find(({ id }) => id === row.status)

  useEffect(() => dialog.current?.showModal(), [])

  return (
    <dialog
      ref={dialog}
      aria-labelledby="record-name"
      onClose={onClose}
      // The panel fills the dialog, so a click on the dialog itself is a click outside.
      onPointerDown={(event) => event.target === event.currentTarget && dialog.current?.close()}
      className="fixed inset-y-0 right-0 left-auto m-0 h-dvh max-h-none w-full max-w-md bg-surface text-ink transition-[translate,opacity] duration-base backdrop:bg-[rgb(var(--shade)/0.5)] starting:translate-x-8 starting:opacity-0"
    >
      <div className="min-h-full p-6 sm:p-8">
        <button
          type="button"
          aria-label={text.t('action.close')}
          onClick={() => dialog.current?.close()}
          className="-mr-2 ml-auto grid size-11 place-items-center rounded-control text-muted transition-colors hover:bg-soft hover:text-ink"
        >
          <Icon name="close" />
        </button>
        <h2 id="record-name" className="mt-4 font-semibold text-xl">
          {row.name}
        </h2>
        <p className="mt-2 mb-4 text-muted">{row.detail}</p>
        {status ? <Status tone={status.tone}>{status.label}</Status> : null}
        <dl className="mt-8 space-y-5">
          {records.fields.map((field) => (
            <div key={field.key}>
              <dt className="text-muted text-sm">{field.label}</dt>
              <dd className="mt-1 font-semibold text-lg">{formatField(field, row, text)}</dd>
            </div>
          ))}
        </dl>
      </div>
    </dialog>
  )
}
