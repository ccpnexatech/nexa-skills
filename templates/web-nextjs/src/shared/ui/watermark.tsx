/** Marks sample data. Remove it when the screen shows real data. */
export function Watermark({ text }: { text: string }) {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-20 grid select-none place-items-center overflow-hidden lg:left-52"
    >
      <span className="-rotate-12 whitespace-nowrap font-bold text-[14vw] text-ink/4 uppercase leading-none tracking-tight">
        {text}
      </span>
    </div>
  )
}
