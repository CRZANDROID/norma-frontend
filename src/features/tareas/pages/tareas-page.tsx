import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { TaskCatalog } from '@/features/tareas/components/task-catalog'
import { TaskGuide } from '@/features/tareas/components/task-guide'
import { TaskNewForm } from '@/features/tareas/components/task-new-form'
import { exampleSearch } from '@/features/tareas/data/example-tasks'
import { exampleSession } from '@/features/inicio'
import { MenuIcon, ProposalShell } from '@/features/shell'
import { useAuthStore } from '@/store/auth-store'

export function TareasPage() {
  const navigate = useNavigate()
  const clear = useAuthStore((state) => state.clear)
  const [creating, setCreating] = useState(false)
  const [guide, setGuide] = useState(true)
  const read = exampleSearch.lastRound.read
  const total = exampleSearch.lastRound.total

  function salir() {
    clear()
    navigate('/login', { replace: true })
  }

  return (
    <ProposalShell session={exampleSession} onLogout={salir} crumb="Tareas">
      <main
        id="vista"
        tabIndex={-1}
        className="mx-auto flex w-full max-w-[1480px] flex-col gap-8 px-4 py-8 sm:px-8"
      >
        {guide ? <TaskGuide onDismiss={() => setGuide(false)} /> : null}
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="max-w-xl">
            <h1 className="m-0 font-[Montserrat,Arial,sans-serif] text-[30px] leading-[38px] font-bold tracking-[-0.01em]">
              Tareas
            </h1>
            <p className="mt-1 text-[#434E5F]">
              El catálogo de tareas. Cada una define qué busca, en qué fuentes,
              cuándo arma el pre-reporte y para qué cliente.
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              className="inline-flex h-10 cursor-pointer items-center gap-2 rounded-lg border-0 bg-[#26468A] px-4 text-sm font-semibold text-white hover:bg-[#18336D]"
              onClick={() => setCreating(true)}
            >
              <MenuIcon name="plus" size={18} strokeWidth={1.75} />
              Nueva tarea
            </button>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-4 rounded-xl border border-[#FFC8DC] bg-[#FFF2F7] px-4 py-3 text-[#142744]">
          <span className="inline-flex h-7 items-center gap-2 rounded-full bg-[#FFE3ED] px-3 text-[13px] font-semibold text-[#911152]">
            <span className="size-2 rotate-45 bg-[#B4286A]" aria-hidden />
            En curso
          </span>
          <p className="m-0 min-w-[240px] flex-1 text-sm">
            <span className="font-semibold">Etiquetado frontal</span> está en curso para{' '}
            {exampleSearch.client}. Leyó {read} de {total} fuentes.
          </p>
          <div
            className="h-2.5 min-w-[140px] flex-1 overflow-hidden rounded-full bg-[#EAEDF2]"
            role="progressbar"
            aria-label="Avance de la ronda"
            aria-valuemin={0}
            aria-valuemax={total}
            aria-valuenow={read}
          >
            <span
              className="block h-2.5 rounded-full bg-[linear-gradient(90deg,#26468A_0%,#6B2A80_55%,#BE2B66_100%)]"
              style={{ width: `${(read / total) * 100}%` }}
            />
          </div>
        </div>

        <TaskCatalog />
        {creating ? <TaskNewForm onClose={() => setCreating(false)} /> : null}
      </main>
    </ProposalShell>
  )
}
