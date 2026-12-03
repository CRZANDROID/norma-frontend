import type { ReactNode } from 'react'
import { useExampleClients } from '@/features/clients/rework/data/example-clients'
import { taskClientByName } from '@/features/tareas/data/example-tasks'
import type { TaskDraft } from '@/features/tareas/components/task-fields'

const week = [
  { id: 'lun', short: 'lun' },
  { id: 'mar', short: 'mar' },
  { id: 'mie', short: 'mié' },
  { id: 'jue', short: 'jue' },
  { id: 'vie', short: 'vie' },
  { id: 'sab', short: 'sáb' },
  { id: 'dom', short: 'dom' },
] as const

const formats: Record<TaskDraft['format'], string> = {
  ejecutivo: 'Ejecutivo',
  detallado: 'Detallado',
  corto: 'Corto',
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

/** Reloj de la maqueta: 14 nov 2026, 2:10 p.m. */
const now = new Date(2026, 10, 14, 14, 10)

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

function weekIndex(date: Date) {
  const day = date.getDay()
  return day === 0 ? 6 : day - 1
}

function nextSearches(days: boolean[], hour: string) {
  const [hours, minutes] = (hour || '00:00').split(':').map(Number)
  const found: Date[] = []
  const cursor = new Date(now)
  cursor.setHours(0, 0, 0, 0)
  for (let step = 0; step < 28 && found.length < 3; step += 1) {
    if (days[weekIndex(cursor)]) {
      const when = new Date(cursor)
      when.setHours(hours || 0, minutes || 0, 0, 0)
      if (when > now) found.push(when)
    }
    cursor.setDate(cursor.getDate() + 1)
  }
  return found.map((when) => {
    const day = week[weekIndex(when)]
    const hh = String(when.getHours()).padStart(2, '0')
    const mm = String(when.getMinutes()).padStart(2, '0')
    return `${day.short} ${when.getDate()} ${months[when.getMonth()]}, ${hh}:${mm}`
  })
}

function periodText(draft: TaskDraft) {
  if (draft.period === 'anio') return 'Desde hace un año.'
  if (draft.period === 'mes') return 'Desde hace un mes.'
  if (draft.period === 'hoy') return 'A partir de hoy.'
  if (draft.period === 'historia') return 'Toda la historia.'
  if (draft.periodFrom && draft.periodTo) {
    return `Del ${shortDate(draft.periodFrom)} al ${shortDate(draft.periodTo)}.`
  }
  return 'Elige las dos fechas.'
}

function receivers(draft: TaskDraft) {
  const names = [
    draft.directedTo,
    ...(draft.clientRecipients ?? []),
    ...(draft.analystRecipients ?? []),
  ]
    .map((name) => name.trim())
    .filter(Boolean)
  return [...new Set(names)]
}

function Note({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="flex flex-col gap-1.5 border-t border-[#EAEDF2] pt-4">
      <p className="m-0 text-xs font-semibold tracking-[0.08em] text-[#596679] uppercase">
        {label}
      </p>
      <div className="text-sm leading-5 text-[#142744]">{children}</div>
    </div>
  )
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
  const searches = nextSearches(days, hour)
  const people = receivers(draft)
  const objective = draft.objective.trim() || 'Falta el objetivo.'

  return (
    <div className="grid items-start gap-6 min-[1100px]:grid-cols-[minmax(0,1fr)_320px]">
      <div className="flex min-w-0 flex-col gap-4">{children}</div>
      <aside
        className="min-[1100px]:sticky min-[1100px]:top-20"
        aria-label="Así va a trabajar"
      >
        <section className="flex flex-col gap-4 rounded-2xl border border-[#D5DBE4] bg-white p-5">
          <h2 className="m-0 font-[Montserrat,Arial,sans-serif] text-base leading-6 font-semibold text-[#142744]">
            Así va a trabajar
          </h2>
          <p className="m-0 text-[15px] leading-6 text-[#142744]">
            Para {draft.client}. {objective}
          </p>
          <Note label="Próximas búsquedas">
            {searches.length ? (
              <div className="flex flex-col gap-1 font-[JetBrains_Mono,Menlo,Consolas,monospace] text-[13px] text-[#434E5F]">
                {searches.map((line) => (
                  <p key={line} className="m-0">
                    {line}
                  </p>
                ))}
              </div>
            ) : (
              <p className="m-0">Elige al menos un día.</p>
            )}
          </Note>
          <Note label="Periodo">
            <p className="m-0">{periodText(draft)}</p>
          </Note>
          <Note label="Formato">
            <p className="m-0">{formats[draft.format]}</p>
          </Note>
          <Note label="Quién recibe">
            <p className="m-0">
              {people.length ? joinNames(people) : 'Nadie todavía.'}
            </p>
          </Note>
          <Note label="Autorización">
            <p className="m-0">
              {draft.requiresAuth
                ? 'Espera en Reportes hasta que el analista lo suelte.'
                : 'Se envía solo al armarse.'}
            </p>
          </Note>
        </section>
      </aside>
    </div>
  )
}
