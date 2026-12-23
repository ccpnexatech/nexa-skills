import type { ReactNode } from 'react'

interface Props {
  title: string
  description: string
  legend?: ReactNode
  ticks: number[]
  labels: string[]
  table: { head: string[]; rows: (string | number)[][] }
  children: ReactNode
}

/** Title, axis, grid and table shared by the charts. The plot goes in children. */
export function ChartFrame({ title, description, legend, ticks, labels, table, children }: Props) {
  const top = ticks.at(-1) ?? 1

  return (
    <figure className="rounded-md border border-line bg-surface p-5">
      <figcaption className="mb-5 flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
        <span className="font-semibold">{title}</span>
        {legend}
      </figcaption>
      <div
        role="img"
        aria-label={description}
        className="grid grid-cols-[2rem_1fr] text-muted text-xs"
      >
        <div className="relative h-56">
          {ticks.map((tick) => (
            <span
              key={tick}
              style={{ bottom: `${(tick / top) * 100}%` }}
              className="absolute right-2 translate-y-1/2"
            >
              {tick}
            </span>
          ))}
        </div>
        <div className="relative h-56">
          {ticks.map((tick) => (
            <span
              key={tick}
              style={{ bottom: `${(tick / top) * 100}%` }}
              className="absolute inset-x-0 border-line border-b"
            />
          ))}
          {children}
        </div>
        <span />
        <div className="flex pt-2">
          {labels.map((label) => (
            <span key={label} className="flex-1 truncate text-center">
              {label}
            </span>
          ))}
        </div>
      </div>
      <details className="mt-4 text-sm">
        <summary className="w-fit cursor-pointer text-muted hover:text-ink">Ver em tabela</summary>
        <table className="mt-3 w-full text-left">
          <thead className="text-muted">
            <tr>
              {table.head.map((cell) => (
                <th key={cell} scope="col" className="py-1 font-medium">
                  {cell}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {table.rows.map(([name, ...cells]) => (
              <tr key={name} className="border-line border-t">
                <th scope="row" className="py-1 font-normal">
                  {name}
                </th>
                {cells.map((cell, index) => (
                  <td key={table.head[index + 1]}>{cell}</td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </details>
    </figure>
  )
}
