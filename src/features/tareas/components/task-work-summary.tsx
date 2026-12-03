import type { ReactNode } from 'react'
import { useExampleClients } from '@/features/clients/rework/data/example-clients'
import { taskClientByName } from '@/features/tareas/data/example-tasks'
import type { TaskDraft } from '@/features/tareas/components/task-fields'

const week = [
  { id: 'lun', name: 'lunes' },
  { id: 'mar', name: 'martes' },
  { id: 'mie', name: 'miércoles' },
  { id: 'jue', name: 'jueves' },
  { id: 'vie', name: 'viernes' },
  { id: 'sab', name: 'sábado' },
  { id: 'dom', name: 'domingo' },
] as const

const formats: Record<TaskDraft['format'], string> = {
  ejecutivo: 'ejecutivo',
  detallado: 'detallado',
  corto: 'corto',
}

const months = [
  'ene',
  'feb',
  'mar',
  'abr',
  'may',
  'jun',
  'jul',
  'ago',
  'sep',
  'oct',
  'nov',
  'dic',
]

function joinNames(names: string[]) {
  if (names.length === 0) return ''
  if (names.length === 1) return names[0]
  return `${names.slice(0, -1).join(', ')} y ${names.at(-1)}`
}

function shortDate(value: string) {
  const [year, month, day] = value.split('-')
  const monthName = months[Number(month) - 1]
  if (!year || !monthName || !day) return value
  return `${Number(day)} ${monthName} ${year}`
}

function periodSentence(draft: TaskDraft) {
  if (draft.period === 'anio') return 'Junta lo publicado desde hace un año.'
  if (draft.period === 'mes') return 'Junta lo publicado desde hace un mes.'
  if (draft.period === 'hoy') return 'Junta lo publicado a partir de hoy.'
  if (draft.period === 'historia') return 'Junta lo publicado en toda la historia.'
  if (draft.periodFrom && draft.periodTo) {
    return `Junta lo publicado del ${shortDate(draft.periodFrom)} al ${shortDate(draft.periodTo)}.`
  }
  return 'Junta lo publicado en el rango que elijas.'
}

export function taskWorkSummary(draft: TaskDraft, days: boolean[], hour: string) {
  const names = week.filter((_, index) => days[index]).map((day) => day.name)
  const schedule = names.length
    ? `Busca el ${joinNames(names)} a las ${hour || '—'}.`
    : 'Todavía no tiene horario de búsqueda.'
  const objective = draft.objective.trim() || 'Falta el objetivo.'
  const sending = draft.requiresAuth
    ? 'Espera autorización.'
    : 'Se envía al armarse.'
  return `Para ${draft.client}. ${objective} ${schedule} ${periodSentence(draft)} El reporte es ${formats[draft.format]}. ${sending}`
}

export function TaskWorkLayout({
  draft,
  children,
}: {
  draft: TaskDraft
  children: ReactNode
}) {
  const clients = useExampleClients()
  const saved = clients.find((item) => item.name === draft.client)
  const client = taskClientByName(draft.client)
  const days = saved
    ? week.map((day) => (saved.searchDays ?? []).includes(day.id))
    : client.days
  const hour = saved?.searchHour || client.hour
  const summary = taskWorkSummary(draft, days, hour)

  return (
    <div className="grid items-start gap-6 min-[1100px]:grid-cols-[minmax(0,1fr)_320px]">
      <div className="flex min-w-0 flex-col gap-4">{children}</div>
      <aside
        className="min-[1100px]:sticky min-[1100px]:top-20"
        aria-label="Así va a trabajar"
      >
        <section className="flex flex-col gap-3 rounded-2xl border border-[#D5DBE4] bg-white p-5">
          <h2 className="m-0 font-[Montserrat,Arial,sans-serif] text-base leading-6 font-semibold text-[#142744]">
            Así va a trabajar
          </h2>
          <p className="m-0 text-[15px] leading-6 text-[#142744]">{summary}</p>
        </section>
      </aside>
    </div>
  )
}
