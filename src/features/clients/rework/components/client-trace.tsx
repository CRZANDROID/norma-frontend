import { useEffect } from 'react'
import type { ExampleTrace } from '@/features/clients/rework/data/example-clients'
import { MenuIcon } from '@/features/shell'

const statusLabel = {
  ok: 'Exitosa',
  al: 'Con fallas',
  er: 'Fallida',
} as const

const statusClass = {
  ok: 'bg-[#E0F2E7] text-[#005F38]',
  al: 'bg-[#FAEAD6] text-[#704300]',
  er: 'bg-[#FFE3DF] text-[#950911]',
} as const

const markClass = {
  ok: 'bg-[#0E794C]',
  al: 'bg-[#D28F0E]',
  er: 'bg-[#B92323]',
} as const

type ClientTraceProps = {
  entries: ExampleTrace[]
}

export function ClientTrace({ entries }: ClientTraceProps) {
  return (
    <section className="flex flex-col gap-3" aria-labelledby="fuentes-recorridas">
      <p
        id="fuentes-recorridas"
        className="m-0 text-xs font-semibold tracking-[0.08em] text-[#596679] uppercase"
      >
        Fuentes recorridas
      </p>
      {entries.length ? (
        <ol className="m-0 flex list-none flex-col gap-3.5 p-0">
          {entries.map((entry) => (
            <li key={`${entry.at}-${entry.source}`} className="flex gap-3">
              <span
                className={`mt-[7px] size-2 shrink-0 rotate-45 ${markClass[entry.status]}`}
                aria-hidden
              />
              <div className="flex min-w-0 flex-1 flex-col">
                <span className="font-[JetBrains_Mono,Menlo,Consolas,monospace] text-xs text-[#596679]">
                  {entry.at}
                </span>
                <span className="text-sm text-[#142744]">
                  <span className="font-semibold">{entry.source}</span>{' '}
                  {entry.found}
                </span>
                {entry.error ? (
                  <span
                    className={`text-[13px] ${entry.status === 'er' ? 'text-[#950911]' : 'text-[#704300]'}`}
                  >
                    {entry.error}
                  </span>
                ) : null}
              </div>
              <span
                className={`inline-flex h-7 shrink-0 items-center rounded-full px-3 text-[13px] font-semibold ${statusClass[entry.status]}`}
              >
                {statusLabel[entry.status]}
              </span>
            </li>
          ))}
        </ol>
      ) : (
        <p className="m-0 text-sm text-[#596679]">Este cliente todavía no tiene recorridos.</p>
      )}
    </section>
  )
}

type ClientTraceDrawerProps = {
  name: string
  entries: ExampleTrace[]
  onClose: () => void
}

export function ClientTraceDrawer({
  name,
  entries,
  onClose,
}: ClientTraceDrawerProps) {
  useEffect(() => {
    function onKey(event: KeyboardEvent) {
      if (event.key === 'Escape') onClose()
    }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [onClose])

  return (
    <div
      className="fixed inset-0 z-40 flex justify-end bg-[rgba(13,26,48,0.45)]"
      onClick={onClose}
    >
      <aside
        role="dialog"
        aria-modal="true"
        aria-labelledby="drT"
        className="flex h-full w-full max-w-[500px] flex-col gap-5 overflow-y-auto bg-white p-6 text-[#142744] shadow-[0_18px_40px_rgba(20,39,68,0.18)]"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-3">
          <div className="flex flex-col gap-1">
            <h2
              id="drT"
              className="m-0 font-[Montserrat,Arial,sans-serif] text-xl leading-7 font-semibold"
            >
              Trazabilidad
            </h2>
            <p className="m-0 font-semibold text-[#434E5F]">{name}</p>
          </div>
          <button
            type="button"
            className="inline-flex size-9 cursor-pointer items-center justify-center rounded-lg border-0 bg-transparent text-[#434E5F] hover:bg-[#E3EDFF]"
            aria-label="Cerrar"
            onClick={onClose}
          >
            <MenuIcon name="x" size={20} strokeWidth={2} />
          </button>
        </div>
        <ClientTrace entries={entries} />
      </aside>
    </div>
  )
}
