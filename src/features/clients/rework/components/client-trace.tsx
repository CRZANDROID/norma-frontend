import type { ExampleTrace } from '@/features/clients/rework/data/example-clients'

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
    <section
      className="flex flex-col gap-3 border-t-2 border-[#D5DBE4] pt-5"
      aria-labelledby="traza"
    >
      <h2
        id="traza"
        className="m-0 font-[Montserrat,Arial,sans-serif] text-xl leading-7 font-semibold"
      >
        Trazabilidad
      </h2>
      <p className="m-0 text-xs font-semibold tracking-[0.08em] text-[#596679] uppercase">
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
