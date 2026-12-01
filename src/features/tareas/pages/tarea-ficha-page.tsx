import { useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { TaskSearch } from '@/features/tareas/components/task-search'
import {
  exampleTasks,
  type TaskStatus,
} from '@/features/tareas/data/example-tasks'
import { exampleSession } from '@/features/inicio'
import { ProposalShell } from '@/features/shell'
import { useAuthStore } from '@/store/auth-store'

export function TareaFichaPage() {
  const { tema } = useParams()
  const navigate = useNavigate()
  const clear = useAuthStore((state) => state.clear)
  const task = exampleTasks.find((item) => item.theme === tema) ?? null
  const [status, setStatus] = useState<TaskStatus>(task?.status ?? 'curso')
  const [instructions, setInstructions] = useState(task?.instructions ?? '')

  function salir() {
    clear()
    navigate('/login', { replace: true })
  }

  return (
    <ProposalShell session={exampleSession} onLogout={salir} crumb="Tareas">
      <main
        id="vista"
        tabIndex={-1}
        className="mx-auto flex w-full max-w-[760px] flex-col gap-6 px-4 py-8 sm:px-8"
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
                {task.theme}
              </h1>
            </div>
            <section className="flex flex-col gap-3 rounded-2xl border border-[#D5DBE4] bg-white p-6">
              <label
                className="flex flex-col gap-1.5 text-[13px] font-semibold"
                htmlFor="tarea-instrucciones"
              >
                Instrucciones
                <textarea
                  id="tarea-instrucciones"
                  className="min-h-28 w-full rounded-lg border border-[#738095] bg-white px-3 py-2.5 text-sm leading-[22px] font-normal text-[#142744] outline-none focus:border-[#395EAD] focus:shadow-[0_0_0_3px_#C8DBFF]"
                  value={instructions}
                  onChange={(event) => setInstructions(event.target.value)}
                />
              </label>
              <p className="m-0 text-xs text-[#596679]">
                En lenguaje natural. Nada se guarda solo.
              </p>
            </section>
            <section className="flex flex-col gap-2" aria-labelledby="tarea-estado">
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
            </section>
            <TaskSearch />
            <section className="flex flex-col gap-3" aria-labelledby="tarea-hallazgos">
              <h2
                id="tarea-hallazgos"
                className="m-0 font-[Montserrat,Arial,sans-serif] text-base leading-6 font-semibold"
              >
                Hallazgos
              </h2>
              <ul className="m-0 flex list-none flex-col gap-3 p-0">
                {task.findings.map((finding) => (
                  <li
                    key={finding.title}
                    className="rounded-xl border border-[#D5DBE4] bg-white px-4 py-3"
                  >
                    <p className="m-0 font-semibold">{finding.title}</p>
                    <p className="mt-1 text-sm leading-[22px] text-[#434E5F]">
                      {finding.detail}
                    </p>
                  </li>
                ))}
              </ul>
            </section>
            <div>
              <button
                type="button"
                className="inline-flex h-10 cursor-pointer items-center rounded-lg border-0 bg-[#26468A] px-4 text-sm font-semibold text-white hover:bg-[#18336D]"
              >
                Generar PDF
              </button>
            </div>
          </>
        )}
      </main>
    </ProposalShell>
  )
}
