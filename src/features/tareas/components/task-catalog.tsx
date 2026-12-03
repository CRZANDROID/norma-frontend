import { useState } from 'react'
import { Link } from 'react-router-dom'
import { TaskTraceDrawer } from '@/features/tareas/components/task-trace'
import {
  exampleTasks,
  taskClients,
  taskStatusLabel,
  type ExampleTask,
  type TaskStatus,
} from '@/features/tareas/data/example-tasks'
import { MenuIcon } from '@/features/shell'

const dayLabel: Record<string, string> = {
  lun: 'Lun',
  mar: 'Mar',
  mie: 'Mié',
  jue: 'Jue',
  vie: 'Vie',
  sab: 'Sáb',
  dom: 'Dom',
}

function reportWhen(task: ExampleTask) {
  const days = task.reportDays.map((id) => dayLabel[id] ?? id).join(', ')
  return `${days} · ${task.reportHour}`
}

const statusClass: Record<TaskStatus, string> = {
  curso: 'bg-[#FFE3ED] text-[#911152]',
  listo: 'bg-[#E0F2E7] text-[#005F38]',
}

export function TaskCatalog() {
  const [tasks, setTasks] = useState(exampleTasks)
  const [query, setQuery] = useState('')
  const [client, setClient] = useState('todos')
  const [archivedView, setArchivedView] = useState(false)
  const [pendingArchive, setPendingArchive] = useState<string | null>(null)
  const [filter, setFilter] = useState<'todos' | TaskStatus>('todos')
  const [traceTheme, setTraceTheme] = useState<string | null>(null)
  const traced = tasks.find((task) => task.theme === traceTheme) ?? null
  const confirming = tasks.find((task) => task.theme === pendingArchive) ?? null
  const needle = query.trim().toLowerCase()
  const pool = tasks.filter((task) => task.archived === archivedView)
  const visible = pool.filter((task) => {
    if (!archivedView && filter !== 'todos' && task.status !== filter) return false
    if (client !== 'todos' && task.client !== client) return false
    if (!needle) return true
    return `${task.name} ${task.pdfTitle} ${task.client}`.toLowerCase().includes(needle)
  })
  const count = (status: TaskStatus) =>
    tasks.filter((task) => !task.archived && task.status === status).length

  function patchTask(theme: string, partial: Partial<ExampleTask>) {
    setTasks((current) =>
      current.map((task) => (task.theme === theme ? { ...task, ...partial } : task)),
    )
  }

  return (
    <>
      <div className="grid gap-4 sm:grid-cols-2" role="group" aria-label="Filtrar por estado">
        {(
          [
            ['curso', 'En curso', '#B4286A'],
            ['listo', 'Listo', '#0E794C'],
          ] as const
        ).map(([key, label, color]) => (
          <button
            key={key}
            type="button"
            aria-pressed={filter === key}
            className={`flex flex-col gap-0.5 rounded-xl border bg-white px-5 py-4 text-left ${filter === key ? 'border-[#26468A] shadow-[inset_0_0_0_1px_#26468A]' : 'border-[#D5DBE4] hover:border-[#738095]'}`}
            onClick={() => setFilter((current) => (current === key ? 'todos' : key))}
          >
            <span className="inline-flex items-center gap-2 text-[13px] text-[#596679]">
              <span className="size-2 rotate-45" style={{ background: color }} />
              {label}
            </span>
            <b className="font-[Montserrat,Arial,sans-serif] text-[30px] leading-[38px]">
              {count(key)}
            </b>
          </button>
        ))}
      </div>

      <section
        aria-label="Catálogo de tareas"
        className="overflow-hidden rounded-2xl border border-[#D5DBE4] bg-white"
      >
        <div className="flex flex-wrap items-center gap-3 border-b border-[#D5DBE4] px-5 py-4">
          <div className="relative min-w-[220px] flex-1">
            <span className="pointer-events-none absolute top-2.5 left-3 text-[#596679]">
              <MenuIcon name="search" size={18} strokeWidth={1.75} />
            </span>
            <label htmlFor="buscar-tareas" className="sr-only">
              Buscar tareas
            </label>
            <input
              id="buscar-tareas"
              className="h-10 w-full rounded-lg border border-[#738095] bg-white pr-3 pl-10 text-sm outline-none placeholder:text-[#738095] focus:border-[#395EAD] focus:shadow-[0_0_0_3px_#C8DBFF]"
              value={query}
              placeholder="Buscar por nombre, título del PDF o cliente"
              onChange={(event) => setQuery(event.target.value)}
            />
          </div>
          <label className="sr-only" htmlFor="filtro-cliente">
            Cliente
          </label>
          <select
            id="filtro-cliente"
            className="h-10 w-[220px] rounded-lg border border-[#738095] bg-white px-3 text-sm text-[#142744] outline-none focus:border-[#395EAD] focus:shadow-[0_0_0_3px_#C8DBFF]"
            value={client}
            onChange={(event) => setClient(event.target.value)}
          >
            <option value="todos">Todos los clientes</option>
            {taskClients.map((item) => (
              <option key={item.name} value={item.name}>
                {item.name}
              </option>
            ))}
          </select>
          <label className="ml-auto flex items-center gap-2 text-sm text-[#434E5F]">
            <button
              type="button"
              role="switch"
              aria-checked={archivedView}
              aria-label="Ver archivadas"
              className={`flex h-6 w-11 cursor-pointer items-center rounded-full border-0 p-0.5 ${archivedView ? 'bg-[#26468A]' : 'bg-[#738095]'}`}
              onClick={() => setArchivedView((current) => !current)}
            >
              <span
                className={`size-5 rounded-full bg-white transition-transform ${archivedView ? 'translate-x-5' : ''}`}
              />
            </button>
            Ver archivadas
          </label>
        </div>
        <div className="overflow-auto">
          <table className="w-full min-w-[720px] border-separate border-spacing-0 text-sm">
            <caption className="sr-only">Tareas</caption>
            <thead>
              <tr className="bg-[#F5F7F9] text-left text-xs font-semibold tracking-[0.08em] text-[#596679] uppercase">
                <th className="h-11 w-12 px-3 text-center">#</th>
                <th className="h-11 px-3">Nombre</th>
                <th className="h-11 px-3">Cliente</th>
                <th className="h-11 px-3">Fuentes</th>
                <th className="h-11 px-3">Pre-reporte</th>
                <th className="h-11 px-3">Estado</th>
                <th className="h-11 px-3 text-center">Opciones</th>
              </tr>
            </thead>
            <tbody>
              {visible.length ? (
                visible.map((task, index) => (
                  <tr key={task.theme} className="hover:bg-[#F2F7FF]">
                    <td className="border-b border-[#EAEDF2] px-3 py-3 text-center font-[JetBrains_Mono,Menlo,Consolas,monospace] text-xs text-[#596679]">
                      {index + 1}
                    </td>
                    <td className="border-b border-[#EAEDF2] px-3 py-3">
                      <Link
                        to={`/tareas/${task.theme}`}
                        className="font-semibold text-[#142744] underline decoration-[#B4BECE] underline-offset-3 hover:text-[#26468A]"
                      >
                        {task.name}
                      </Link>
                    </td>
                    <td className="border-b border-[#EAEDF2] px-3 py-3">{task.client}</td>
                    <td className="border-b border-[#EAEDF2] px-3 py-3 font-[JetBrains_Mono,Menlo,Consolas,monospace] text-xs">
                      {task.sourceIds.length}
                    </td>
                    <td className="border-b border-[#EAEDF2] px-3 py-3">{reportWhen(task)}</td>
                    <td className="border-b border-[#EAEDF2] px-3 py-3">
                      <div className="flex flex-wrap items-center gap-2">
                        {task.archived ? (
                          <span className="text-[13px] text-[#596679]">Archivada</span>
                        ) : (
                          <>
                            <button
                              type="button"
                              role="switch"
                              aria-checked={task.active}
                              aria-label={`${task.active ? 'Pausar' : 'Activar'} ${task.name}`}
                              className={`flex h-6 w-11 cursor-pointer items-center rounded-full border-0 p-0.5 ${task.active ? 'bg-[#26468A]' : 'bg-[#738095]'}`}
                              onClick={() => patchTask(task.theme, { active: !task.active })}
                            >
                              <span
                                className={`size-5 rounded-full bg-white transition-transform ${task.active ? 'translate-x-5' : ''}`}
                              />
                            </button>
                            <span className={task.active ? 'font-semibold' : 'text-[#596679]'}>
                              {task.active ? 'Activa' : 'Pausada'}
                            </span>
                          </>
                        )}
                        <span
                          className={`inline-flex h-7 items-center rounded-full px-3 text-[13px] font-semibold ${statusClass[task.status]}`}
                        >
                          {taskStatusLabel(task.status)}
                        </span>
                      </div>
                    </td>
                    <td className="border-b border-[#EAEDF2] px-3 py-3 text-center">
                      <span className="inline-flex justify-center gap-0.5">
                        <Link
                          to={`/tareas/${task.theme}`}
                          className="inline-flex size-9 items-center justify-center rounded-lg text-[#26468A] hover:bg-[#E3EDFF]"
                          aria-label={`Abrir la tarea ${task.name}`}
                          title="Abrir tarea"
                        >
                          <MenuIcon name="edit" size={18} strokeWidth={1.75} />
                        </Link>
                        <button
                          type="button"
                          className="inline-flex size-9 cursor-pointer items-center justify-center rounded-lg border-0 bg-transparent text-[#434E5F] hover:bg-[#E3EDFF] hover:text-[#18336D]"
                          aria-label={`Ver trazabilidad de ${task.name}`}
                          title="Ver trazabilidad"
                          onClick={() => setTraceTheme(task.theme)}
                        >
                          <MenuIcon name="hist" size={18} strokeWidth={1.75} />
                        </button>
                        {task.archived ? (
                          <button
                            type="button"
                            className="inline-flex size-9 cursor-pointer items-center justify-center rounded-lg border-0 bg-transparent text-[#26468A] hover:bg-[#E3EDFF]"
                            aria-label={`Restaurar ${task.name}`}
                            title="Restaurar"
                            onClick={() =>
                              patchTask(task.theme, { archived: false, active: true })
                            }
                          >
                            <MenuIcon name="restore" size={18} strokeWidth={1.75} />
                          </button>
                        ) : (
                          <button
                            type="button"
                            className="inline-flex size-9 cursor-pointer items-center justify-center rounded-lg border-0 bg-transparent text-[#B92323] hover:bg-[#FFE3DF]"
                            aria-label={`Eliminar ${task.name}`}
                            title="Eliminar"
                            onClick={() => setPendingArchive(task.theme)}
                          >
                            <MenuIcon name="trash" size={18} strokeWidth={1.75} />
                          </button>
                        )}
                      </span>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={7} className="px-8 py-8 text-center font-semibold">
                    {archivedView
                      ? 'No hay tareas archivadas.'
                      : 'No hay tareas con estos filtros.'}
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
        <div className="border-t border-[#D5DBE4] bg-[#F5F7F9] px-5 py-3 text-[13px] text-[#596679]">
          Mostrando {visible.length} de {pool.length} tareas
          {archivedView ? ' archivadas' : ''}
        </div>
      </section>
      {confirming ? (
        <div
          className="fixed inset-0 z-40 flex items-center justify-center bg-[rgba(13,26,48,0.45)] px-4"
          onClick={() => setPendingArchive(null)}
        >
          <div
            role="alertdialog"
            aria-modal="true"
            aria-labelledby="archivar-tarea"
            className="w-full max-w-[460px] rounded-3xl bg-white p-6 text-[#142744] shadow-[0_18px_40px_rgba(20,39,68,0.18)]"
            onClick={(event) => event.stopPropagation()}
          >
            <h2
              id="archivar-tarea"
              className="m-0 font-[Montserrat,Arial,sans-serif] text-xl leading-7 font-semibold"
            >
              ¿Eliminar la tarea?
            </h2>
            <p className="mt-2 text-sm text-[#434E5F]">
              «{confirming.name}» saldrá del catálogo. No se borra: queda en el
              historial de archivadas.
            </p>
            <div className="mt-5 flex justify-end gap-2">
              <button
                type="button"
                className="inline-flex h-10 items-center rounded-lg border border-[#738095] bg-white px-4 text-sm font-semibold"
                onClick={() => setPendingArchive(null)}
              >
                Cancelar
              </button>
              <button
                type="button"
                className="inline-flex h-10 items-center rounded-lg border-0 bg-[#B92323] px-4 text-sm font-semibold text-white"
                onClick={() => {
                  patchTask(confirming.theme, { archived: true, active: false })
                  setPendingArchive(null)
                }}
              >
                Archivar
              </button>
            </div>
          </div>
        </div>
      ) : null}
      {traced ? (
        <TaskTraceDrawer
          name={traced.name}
          client={traced.client}
          rounds={traced.rounds}
          onClose={() => setTraceTheme(null)}
        />
      ) : null}
    </>
  )
}
