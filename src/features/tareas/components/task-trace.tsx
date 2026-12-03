import { useEffect } from 'react'
import type { TaskRound } from '@/features/tareas/data/example-tasks'
import { MenuIcon } from '@/features/shell'

const outcomeLabel = {
  bien: 'Salió bien',
  fallas: 'Con fallas',
  no: 'No pudo leer',
  curso: 'En curso',
} as const

const outcomeClass = {
  bien: 'bg-[#E0F2E7] text-[#005F38]',
  fallas: 'bg-[#FAEAD6] text-[#704300]',
  no: 'bg-[#FFE3DF] text-[#950911]',
  curso: 'bg-[#FFE3ED] text-[#911152]',
} as const

const outcomeMark = {
  bien: 'bg-[#0E794C]',
  fallas: 'bg-[#D28F0E]',
  no: 'bg-[#B92323]',
  curso: 'bg-[#B4286A]',
} as const

type TaskTraceDrawerProps = {
  name: string
  client: string
  rounds: TaskRound[]
  onClose: () => void
}

export function TaskTraceDrawer({
  name,
  client,
  rounds,
  onClose,
}: TaskTraceDrawerProps) {
  useEffect(() => {
    function onKey(event: KeyboardEvent) {
      if (event.key === 'Escape') onClose()
    }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [onClose])

  const count = (outcome: TaskRound['outcome']) =>
    rounds.filter((round) => round.outcome === outcome).length

  return (
    <div
      className="fixed inset-0 z-40 flex justify-end bg-[rgba(13,26,48,0.45)]"
      onClick={onClose}
    >
      <aside
        role="dialog"
        aria-modal="true"
        aria-labelledby="traza-tarea"
        className="flex h-full w-full max-w-[500px] flex-col gap-5 overflow-y-auto bg-white p-6 text-[#142744] shadow-[0_18px_40px_rgba(20,39,68,0.18)]"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-3">
          <div className="flex flex-col gap-1">
            <h2
              id="traza-tarea"
              className="m-0 font-[Montserrat,Arial,sans-serif] text-xl leading-7 font-semibold"
            >
              Trazabilidad
            </h2>
            <p className="m-0 font-semibold text-[#434E5F]">
              {name} · {client}
            </p>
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
        <section
          className="flex flex-col gap-3 border-t-2 border-[#D5DBE4] pt-5"
          aria-labelledby="rondas-tarea"
        >
          <div className="flex items-end justify-between gap-3">
            <h3
              id="rondas-tarea"
              className="m-0 font-[Montserrat,Arial,sans-serif] text-base leading-6 font-semibold"
            >
              Historial de rondas
            </h3>
            <span className="text-[13px] text-[#596679]">
              {rounds.length} {rounds.length === 1 ? 'reciente' : 'recientes'}
            </span>
          </div>
          {rounds.length ? (
            <>
              <div className="flex flex-wrap gap-2">
                {(['bien', 'fallas', 'no', 'curso'] as const).map((outcome) =>
                  count(outcome) ? (
                    <span
                      key={outcome}
                      className={`inline-flex h-7 items-center gap-2 rounded-full px-3 text-[13px] font-semibold ${outcomeClass[outcome]}`}
                    >
                      <span
                        className={`size-2 rotate-45 ${outcomeMark[outcome]}`}
                        aria-hidden
                      />
                      {count(outcome)} {outcomeLabel[outcome].toLowerCase()}
                    </span>
                  ) : null,
                )}
              </div>
              <ol className="m-0 flex list-none flex-col p-0">
                {rounds.map((round) => (
                  <li
                    key={round.at}
                    className="flex items-start justify-between gap-3 border-b border-[#EAEDF2] py-2.5"
                  >
                    <div className="flex min-w-0 flex-col gap-1">
                      <span className="font-[JetBrains_Mono,Menlo,Consolas,monospace] text-xs text-[#596679]">
                        {round.at}
                      </span>
                      <p className="m-0 text-[13px] leading-5 text-[#434E5F]">
                        {round.searched}
                      </p>
                      <p className="m-0 text-[13px] leading-5 text-[#434E5F]">
                        {round.found}
                      </p>
                      {round.failed ? (
                        <p className="m-0 text-[13px] leading-5 text-[#704300]">
                          {round.failed}
                        </p>
                      ) : null}
                    </div>
                    <span
                      className={`inline-flex h-7 shrink-0 items-center gap-2 rounded-full px-3 text-[13px] font-semibold whitespace-nowrap ${outcomeClass[round.outcome]}`}
                    >
                      <span
                        className={`size-2 rotate-45 ${outcomeMark[round.outcome]}`}
                        aria-hidden
                      />
                      {outcomeLabel[round.outcome]}
                    </span>
                  </li>
                ))}
              </ol>
            </>
          ) : (
            <p className="m-0 text-[13px] text-[#596679]">
              Esta tarea todavía no ha salido a buscar.
            </p>
          )}
        </section>
      </aside>
    </div>
  )
}
