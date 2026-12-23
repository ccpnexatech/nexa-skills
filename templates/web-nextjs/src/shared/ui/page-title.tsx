interface Props {
  /** The reading of the screen, not only its name. */
  title: string
  hint: string
}

export function PageTitle({ title, hint }: Props) {
  return (
    <div className="mb-6 sm:mb-8">
      <h1 className="font-semibold text-2xl">{title}</h1>
      <p className="mt-3 text-muted">{hint}</p>
    </div>
  )
}
