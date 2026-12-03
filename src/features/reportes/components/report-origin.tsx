import type { ExampleReport } from '@/features/reportes/data/example-reports'

const runClass = {
  bien: 'bg-[#E0F2E7] text-[#005F38]',
  fallas: 'bg-[#FAEAD6] text-[#704300]',
  no: 'bg-[#FFE3DF] text-[#950911]',
} as const

function Note({ label, children }: { label: string; children: string }) {
  return (
    <div className="flex flex-col gap-1">
      <p className="m-0 text-xs font-semibold tracking-[0.08em] text-[#596679] uppercase">{label}</p>
      <p className="m-0 text-sm leading-5 text-[#142744]">{children}</p>
    </div>
  )
}

export function ReportOrigin({
  report,
  onTrace,
}: {
  report: ExampleReport
  onTrace: () => void
}) {
  const failed = report.runs.some((run) => run.outcome !== 'bien')
  return (
    <section
      className="flex flex-col gap-4 rounded-2xl border border-[#D5DBE4] bg-white p-5"
      aria-labelledby="generado"
    >
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h2
            id="generado"
            className="m-0 font-[Montserrat,Arial,sans-serif] text-base leading-6 font-semibold"
          >
            Así se generó este reporte
          </h2>
          <p className="m-0 text-[13px] text-[#596679]">
            Contexto para quien revisa. No aparece en el PDF del cliente.
          </p>
        </div>
        <button
          type="button"
          className="inline-flex h-8 cursor-pointer items-center rounded-lg border-0 bg-transparent px-3 text-[13px] font-semibold text-[#26468A] hover:bg-[#F2F7FF]"
          onClick={onTrace}
        >
          Ver trazabilidad
        </button>
      </div>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <div className="flex flex-col gap-2">
          <p className="m-0 text-xs font-semibold tracking-[0.08em] text-[#596679] uppercase">
            Corridas incluidas
          </p>
          <p className="m-0 text-sm font-semibold">
            {report.runs.length} {report.runs.length === 1 ? 'corrida' : 'corridas'}
          </p>
          <div className="flex flex-wrap gap-1.5">
            {report.runs.map((run) => (
              <span
                key={run.at}
                className={`inline-flex h-7 items-center rounded-full px-3 text-xs font-semibold ${runClass[run.outcome]}`}
              >
                {run.at}
              </span>
            ))}
          </div>
        </div>
        <Note label="Periodo investigado">{report.period}</Note>
        <Note label="Fuentes leídas">{report.sourcesRead}</Note>
        <Note label="Temas buscados">{report.topics}</Note>
        <Note label="Entrega">{report.delivery}</Note>
        <Note label="Responsable">{report.responsible}</Note>
      </div>
      {failed ? (
        <p className="m-0 rounded-xl bg-[#FFF8EE] px-4 py-3 text-sm text-[#704300]">
          Una corrida no pudo leer todo. El reporte usa lo que sí se leyó.
        </p>
      ) : null}
    </section>
  )
}
