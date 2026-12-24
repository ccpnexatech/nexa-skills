'use client'

import { useState } from 'react'
import { useText } from '@/shared/text/text-provider'
import { EmptyState } from '@/shared/ui/card'
import { Icon } from '@/shared/ui/icon'
import { Status } from '@/shared/ui/status'
import { Tabs } from '@/shared/ui/tabs'
import { type Field, formatField, type RecordRow, type Records, searchRows } from '../model'
import { RecordDetails } from './record-details'

/** Search, filter by status and open the details. Works for any kind of record. */
export function RecordList({ records }: { records: Records }) {
  const { t } = useText()
  const [text, setText] = useState('')
  const [open, setOpen] = useState<RecordRow | null>(null)
  const found = searchRows(records.rows, text)
  const table = (rows: RecordRow[]) => <Table records={records} rows={rows} onOpen={setOpen} />

  return (
    <>
      <label data-tour="search" className="relative mb-4 block max-w-md">
        <span className="sr-only">{records.searchLabel}</span>
        <Icon
          name="search"
          className="pointer-events-none absolute top-3.5 left-4 size-5 text-muted"
        />
        <input
          type="search"
          value={text}
          onChange={(event) => setText(event.target.value)}
          placeholder={records.searchLabel}
          className="min-h-12 w-full rounded-control bg-surface pr-4 pl-12 ring-1 ring-edge ring-inset transition-shadow placeholder:text-muted hover:ring-ink"
        />
      </label>
      <Tabs
        label={t('records.filter')}
        tabs={[
          { id: 'all', label: t('records.all'), content: table(found) },
          ...records.statuses.map(({ id, plural, tone }) => {
            const rows = found.filter(({ status }) => status === id)
            const badge = { count: rows.length, meaning: t('records.here') }
            const label = plural
            return tone === 'waiting' || tone === 'bad'
              ? { id, label, badge, content: table(rows) }
              : { id, label, content: table(rows) }
          }),
        ]}
      />
      {open ? <RecordDetails records={records} row={open} onClose={() => setOpen(null)} /> : null}
    </>
  )
}

interface TableProps {
  records: Records
  rows: RecordRow[]
  onOpen: (row: RecordRow) => void
}

function Table({ records, rows, onOpen }: TableProps) {
  const { t } = useText()
  if (rows.length === 0) {
    return <EmptyState title={t('records.empty')}>{t('records.emptyHint')}</EmptyState>
  }

  return (
    <div data-tour="list" className="overflow-hidden rounded-card border border-line bg-surface">
      <table className="w-full text-left">
        <thead className="hidden text-muted text-sm md:table-header-group">
          <tr className="border-line border-b">
            <Header>{records.singular}</Header>
            {records.fields.map(({ key, label, unit }) => (
              <Header key={key} end={isNumber(unit)}>
                {label}
              </Header>
            ))}
            <Header>{t('records.status')}</Header>
          </tr>
        </thead>
        <tbody className="divide-y divide-line">
          {rows.map((row) => (
            <Row key={row.id} records={records} row={row} onOpen={onOpen} />
          ))}
        </tbody>
      </table>
    </div>
  )
}

const isNumber = (unit: Field['unit']) => unit !== undefined && unit !== 'date'

function Header({ children, end = false }: { children: string; end?: boolean }) {
  return (
    <th scope="col" className={`px-6 py-3 font-medium ${end ? 'text-right' : ''}`}>
      {children}
    </th>
  )
}

/** A table row on wide screens, a card on narrow ones. The whole area opens the details. */
function Row({ records, row, onOpen }: Omit<TableProps, 'rows'> & { row: RecordRow }) {
  const text = useText()
  const status = records.statuses.find(({ id }) => id === row.status)

  return (
    <tr className="relative flex flex-wrap items-center gap-x-4 gap-y-3 p-5 transition-colors hover:bg-page md:table-row md:p-0">
      <th scope="row" className="w-full font-normal md:w-auto md:px-6 md:py-4">
        <button
          type="button"
          onClick={() => onOpen(row)}
          className="min-h-11 text-left after:absolute after:inset-0"
        >
          <strong className="block font-semibold">{row.name}</strong>
          <span className="block text-muted text-sm">{row.detail}</span>
        </button>
      </th>
      {records.fields.map((field) => (
        <td
          key={field.key}
          className={`tabular-nums md:px-6 md:py-4 ${isNumber(field.unit) ? 'md:text-right' : ''}`}
        >
          <span className="block text-muted text-sm md:hidden">{field.label}</span>
          {formatField(field, row, text)}
        </td>
      ))}
      <td className="ml-auto md:px-6 md:py-4">
        {status ? <Status tone={status.tone}>{status.label}</Status> : null}
      </td>
    </tr>
  )
}
