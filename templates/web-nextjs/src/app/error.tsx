'use client'

export default function ErrorPage({ reset }: { error: Error; reset: () => void }) {
  return (
    <div className="py-16">
      <h1 className="text-2xl font-semibold">Não conseguimos abrir esta página</h1>
      <button
        type="button"
        onClick={reset}
        className="mt-6 min-h-12 rounded-control bg-action px-6 font-semibold text-on-action active:scale-98"
      >
        Tentar de novo
      </button>
    </div>
  )
}
