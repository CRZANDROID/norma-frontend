import { Link, useNavigate } from 'react-router-dom'
import {
  exampleTasks,
  taskStatusLabel,
} from '@/features/tareas/data/example-tasks'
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
        className="mx-auto flex w-full max-w-[980px] flex-col gap-8 px-4 py-8 sm:px-8"
      >
        <div>
          <h1 className="m-0 font-[Montserrat,Arial,sans-serif] text-[30px] leading-[38px] font-bold tracking-[-0.01em]">
            Tareas
          </h1>
          <p className="mt-1 text-[#434E5F]">
            Cada tarea dice qué vigilar, con instrucciones en lenguaje natural.
          </p>
        </div>
        <section
          aria-label="Lista de tareas"
          className="overflow-hidden rounded-2xl border border-[#D5DBE4] bg-white"
        >
          <table className="w-full border-separate border-spacing-0 text-sm">
            <caption className="sr-only">Tareas</caption>
            <thead>
              <tr className="bg-[#F5F7F9] text-left text-xs font-semibold tracking-[0.08em] text-[#596679] uppercase">
                <th className="h-11 px-4">Tema</th>
                <th className="h-11 px-4">Cliente</th>
                <th className="h-11 px-4">Estado</th>
              </tr>
            </thead>
            <tbody>
              {exampleTasks.map((task) => (
                <tr key={task.theme} className="hover:bg-[#F2F7FF]">
                  <td className="border-b border-[#EAEDF2] px-4 py-3">
                    <Link
                      to={`/tareas/${task.theme}`}
                      className="font-semibold text-[#142744] underline decoration-[#B4BECE] underline-offset-3 hover:text-[#26468A]"
                    >
                      {task.theme}
                    </Link>
                  </td>
                  <td className="border-b border-[#EAEDF2] px-4 py-3">{task.client}</td>
                  <td className="border-b border-[#EAEDF2] px-4 py-3 text-[#434E5F]">
                    {taskStatusLabel(task.status)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>
      </main>
    </ProposalShell>
  )
}
