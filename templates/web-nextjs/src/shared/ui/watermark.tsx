/** Marks sample data. Remove it when the screen shows real data. */
export function Watermark({ text }: { text: string }) {
  return (
    <span
      aria-hidden="true"
      className="pointer-events-none fixed right-4 bottom-2 sm:right-8 z-20 select-none font-bold text-2xl text-ink/12 font-display leading-none tracking-tight sm:text-3xl"
    >
      {text}
    </span>
  )
}
