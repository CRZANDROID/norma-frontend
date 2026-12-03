import { useState, type FormEvent } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import {
  TaskFields,
  type TaskDraft,
} from '@/features/tareas/components/task-fields'
import {
  exampleTasks,
  type TaskStatus,
} from '@/features/tareas/data/example-tasks'
import { exampleSession } from '@/features/inicio'
import { ProposalShell } from '@/features/shell'
import { Button } from '@/shared/ui/button'
import { useAuthStore } from '@/store/auth-store'

export function TareaFichaPage() {
  const { tema } = useParams()
  const navigate = useNavigate()
  const clear = useAuthStore((state) => state.clear)
  const task = exampleTasks.find((item) => item.theme === tema) ?? null
  const [status, setStatus] = useState<TaskStatus>(task?.status ?? 'curso')
  const [draft, setDraft] = useState<TaskDraft | null>(
    task
      ? {
          name: task.name,
          client: task.client,
          pdfTitle: task.pdfTitle,
          objective: task.objective,
          reportDays: task.reportDays ?? [],
          reportHour: task.reportHour ?? '',
          words: task.words.join(', '),
          topics: task.topics.join(', '),
          sourceIds: task.sourceIds,
          format: task.format,
          directedTo: task.directedTo,
          clientRecipients: task.clientRecipients,
          analystRecipients: task.analystRecipients,
        }
      : null,
  )

  function salir() {
    clear()
    navigate('/login', { replace: true })
  }

  return (
    <ProposalShell session={exampleSession} onLogout={salir} crumb="Tareas">
      <main
        id="vista"
        tabIndex={-1}
        className="flex w-full flex-col gap-6 px-4 py-8 sm:px-8"
      >
        {!task ? (
          <div className="rounded-2xl border border-dashed border-[#B4BECE] px-6 py-10 text-center">
            <p className="m-0 font-semibold">Esa tarea no está en el ejemplo.</p>
            <Link
              to="/tareas"
              className="mt-3 inline-flex text-sm font-semibold text-[#26468A]"
            >
              Volver a la lista
            </Link>
          </div>
        ) : (
          <>
            <div>
              <p className="m-0 text-[13px] text-[#596679]">{task.client}</p>
              <h1 className="m-0 font-[Montserrat,Arial,sans-serif] text-[30px] leading-[38px] font-bold">
                {task.name}
              </h1>
            </div>
            {draft ? (
              <section className="rounded-2xl border border-[#D5DBE4] bg-white p-6">
                <form
                  className="flex flex-col gap-4"
                  onSubmit={(event: FormEvent) => {
                    event.preventDefault()
                  }}
                >
                  <TaskFields
                    draft={draft}
                    onChange={setDraft}
                    idPrefix={task.theme}
                    clientLocked
                  />
                  {draft.sourceIds.length > 0 ? null : (
                    <p className="text-xs text-norma-subtle">
                      Marca al menos una fuente para guardar.
                    </p>
                  )}
                  <div className="flex justify-end">
                    <Button
                      type="submit"
                      disabled={draft.sourceIds.length === 0}
                    >
                      Guardar
                    </Button>
                  </div>
                </form>
                <p className="mt-3 text-xs text-[#596679]">
                  En la maqueta se puede ver y editar. Nada se guarda solo. El horario no cambia por tarea.
                </p>
              </section>
            ) : null}
            <section className="flex flex-wrap items-center gap-4" aria-labelledby="tarea-estado">
              <div className="flex flex-col gap-2">
              <p id="tarea-estado" className="m-0 text-[13px] font-semibold">
                Estado
              </p>
              <div className="inline-flex w-fit gap-1 rounded-[10px] bg-[#EAEDF2] p-1">
                <button
                  type="button"
                  aria-pressed={status === 'curso'}
                  className={`h-9 cursor-pointer rounded-md border-0 px-3.5 text-[13px] ${status === 'curso' ? 'bg-white font-semibold text-[#142744] shadow-[0_1px_3px_rgba(20,39,68,0.12)]' : 'bg-transparent font-medium text-[#434E5F]'}`}
                  onClick={() => setStatus('curso')}
                >
                  En curso
                </button>
                <button
                  type="button"
                  aria-pressed={status === 'listo'}
                  className={`h-9 cursor-pointer rounded-md border-0 px-3.5 text-[13px] ${status === 'listo' ? 'bg-white font-semibold text-[#142744] shadow-[0_1px_3px_rgba(20,39,68,0.12)]' : 'bg-transparent font-medium text-[#434E5F]'}`}
                  onClick={() => setStatus('listo')}
                >
                  Listo
                </button>
              </div>
              </div>
              <p className="m-0 text-sm leading-[22px] text-[#434E5F]">{task.statusLine}</p>
            </section>
          </>
        )}
      </main>
    </ProposalShell>
  )
}
