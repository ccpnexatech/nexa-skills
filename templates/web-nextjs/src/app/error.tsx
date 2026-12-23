'use client'

export default function ErrorPage({ reset }: { error: Error; reset: () => void }) {
  return (
    <div className="py-16">
      <h1 className="text-2xl font-semibold">Não conseguimos abrir esta página</h1>
      <button
        type="button"
        onClick={reset}
        className="mt-6 rounded-lg border border-line px-4 py-2"
      >
        Tentar de novo
      </button>
    </div>
  )
}
