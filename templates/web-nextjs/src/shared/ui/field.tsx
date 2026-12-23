import { type ComponentProps, useId } from 'react'
import { Icon } from './icon'

interface Props extends ComponentProps<'input'> {
  label: string
  error?: string | undefined
}

/** Label always visible, and the problem right under the field that has it. */
export function Field({ label, error, ...input }: Props) {
  const id = useId()

  return (
    <div>
      <label htmlFor={id} className="font-medium">
        {label}
      </label>
      <input
        id={id}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? `${id}-error` : undefined}
        className="mt-1 block min-h-12 w-full rounded-control bg-page px-4 ring-1 ring-edge ring-inset transition-shadow hover:ring-ink aria-invalid:bg-danger-soft aria-invalid:ring-2 aria-invalid:ring-danger"
        {...input}
      />
      {error ? (
        <p id={`${id}-error`} className="mt-2 flex items-start gap-2 text-danger text-sm">
          <Icon name="alert" className="size-5" />
          {error}
        </p>
      ) : null}
    </div>
  )
}
