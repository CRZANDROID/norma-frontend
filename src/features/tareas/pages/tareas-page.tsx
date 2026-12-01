import { useNavigate } from 'react-router-dom'
import { TaskCatalog } from '@/features/tareas/components/task-catalog'
import { exampleSession } from '@/features/inicio'
import { ProposalShell } from '@/features/shell'
import { useAuthStore } from '@/store/auth-store'

export function TareasPage() {
  const navigate = useNavigate()
  const clear = useAuthStore((state) => state.clear)

  function salir() {
    clear()
    navigate('/login', { replace: true })
  }

  return (
    <ProposalShell session={exampleSession} onLogout={salir} crumb="Tareas">
      <main
        id="vista"
        tabIndex={-1}
        className="mx-auto flex w-full max-w-[1280px] flex-col gap-8 px-4 py-8 sm:px-8"
      >
        <div className="max-w-xl">
          <h1 className="m-0 font-[Montserrat,Arial,sans-serif] text-[30px] leading-[38px] font-bold tracking-[-0.01em]">
            Tareas
          </h1>
          <p className="mt-1 text-[#434E5F]">
            Lo que hay que vigilar para cada cliente. El tema, las instrucciones
            y si sigue en curso o ya está listo.
          </p>
        </div>
        <TaskCatalog />
      </main>
    </ProposalShell>
  )
}
