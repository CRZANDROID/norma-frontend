import { useEffect } from 'react'
import type { TaskRound } from '@/features/tareas/data/example-tasks'
import { MenuIcon } from '@/features/shell'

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
        <section className="flex flex-col gap-3" aria-labelledby="rondas-tarea">
          <p
            id="rondas-tarea"
            className="m-0 text-xs font-semibold tracking-[0.08em] text-[#596679] uppercase"
          >
            Rondas
          </p>
          {rounds.length ? (
            <ol className="m-0 flex list-none flex-col gap-3.5 p-0">
              {rounds.map((round) => (
                <li key={round.at} className="flex gap-3">
                  <span
                    className="mt-[7px] size-2 shrink-0 rotate-45 bg-[#26468A]"
                    aria-hidden
                  />
                  <div className="flex min-w-0 flex-1 flex-col">
                    <span className="font-[JetBrains_Mono,Menlo,Consolas,monospace] text-xs text-[#596679]">
                      {round.at}
                    </span>
                    <span className="text-sm text-[#142744]">{round.summary}</span>
                  </div>
                </li>
              ))}
            </ol>
          ) : (
            <p className="m-0 text-sm text-[#596679]">Esta tarea todavía no ha corrido.</p>
          )}
        </section>
      </aside>
    </div>
  )
}
