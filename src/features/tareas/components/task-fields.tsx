import {
  exampleSearch,
  taskRecipients,
  taskSources,
} from '@/features/tareas/data/example-tasks'

export type TaskDraft = {
  name: string
  client: string
  theme: string
  pdfTitle: string
  objective: string
  instructions: string
  from: string
  to: string
  words: string
  topics: string
  sourceIds: string[]
  recipientIds: string[]
}

const inputClass =
  'h-10 w-full rounded-lg border border-[#738095] bg-white px-3 text-sm font-normal text-[#142744] outline-none focus:border-[#395EAD] focus:shadow-[0_0_0_3px_#C8DBFF]'

function chipsOf(value: string) {
  return value
    .split(',')
    .map((item) => item.trim())
    .filter(Boolean)
}

function WordChips({ label, value }: { label: string; value: string }) {
  const items = chipsOf(value)

  return (
    <div className="flex flex-col gap-2">
      <p className="m-0 text-xs leading-4 text-[#596679]">{label}</p>
      <ul className="m-0 flex list-none flex-wrap gap-3 p-0">
        {items.map((item) => (
          <li key={item}>
            <span className="inline-flex h-8 items-center rounded-full bg-[#E3EDFF] px-3 font-[Inter,Arial,sans-serif] text-[13px] leading-5 font-medium whitespace-nowrap text-[#18336D]">
              {item}
            </span>
          </li>
        ))}
      </ul>
    </div>
  )
}

type TaskFieldsProps = {
  draft: TaskDraft
  onChange: (next: TaskDraft) => void
  idPrefix: string
}

export function TaskFields({ draft, onChange, idPrefix }: TaskFieldsProps) {
  function patch(partial: Partial<TaskDraft>) {
    onChange({ ...draft, ...partial })
  }

  function toggle(list: string[], id: string) {
    return list.includes(id) ? list.filter((item) => item !== id) : [...list, id]
  }

  return (
    <div className="flex flex-col gap-4">
      <label className="flex flex-col gap-1.5 text-[13px] font-semibold">
        Nombre de la tarea
        <input
          id={`${idPrefix}-nombre`}
          className={inputClass}
          value={draft.name}
          onChange={(event) => patch({ name: event.target.value })}
        />
      </label>
      <div className="grid gap-3 sm:grid-cols-2">
        <label className="flex flex-col gap-1.5 text-[13px] font-semibold">
          Cliente
          <input
            className={inputClass}
            value={draft.client}
            onChange={(event) => patch({ client: event.target.value })}
          />
        </label>
        <label className="flex flex-col gap-1.5 text-[13px] font-semibold">
          Tema
          <input
            className={inputClass}
            value={draft.theme}
            onChange={(event) => patch({ theme: event.target.value })}
          />
        </label>
      </div>
      <label className="flex flex-col gap-1.5 text-[13px] font-semibold">
        Título del PDF
        <input
          className={inputClass}
          value={draft.pdfTitle}
          onChange={(event) => patch({ pdfTitle: event.target.value })}
        />
      </label>
      <label className="flex flex-col gap-1.5 text-[13px] font-semibold">
        Objetivo
        <textarea
          className="min-h-20 w-full rounded-lg border border-[#738095] px-3 py-2.5 text-sm leading-[22px] font-normal"
          value={draft.objective}
          onChange={(event) => patch({ objective: event.target.value })}
        />
      </label>
      <div className="flex flex-col gap-3">
        <p className="m-0 text-xs leading-4 text-[#596679]">Salen de ese texto.</p>
        <WordChips label="Palabras" value={draft.words} />
        <WordChips label="Temas" value={draft.topics} />
      </div>
      <label className="flex flex-col gap-1.5 text-[13px] font-semibold" htmlFor={`${idPrefix}-instrucciones`}>
        Instrucciones
        <textarea
          id={`${idPrefix}-instrucciones`}
          className="min-h-28 w-full rounded-lg border border-[#738095] px-3 py-2.5 text-sm leading-[22px] font-normal"
          value={draft.instructions}
          onChange={(event) => patch({ instructions: event.target.value })}
        />
      </label>
      <fieldset className="flex flex-col gap-2 border-0 p-0">
        <legend className="text-[13px] font-semibold">Fuentes del cliente</legend>
        {taskSources.map((source) => (
          <label key={source.id} className="flex min-h-11 items-center gap-3 rounded-lg border border-[#D5DBE4] px-3 text-sm font-normal">
            <input
              type="checkbox"
              className="size-4 accent-[#26468A]"
              checked={draft.sourceIds.includes(source.id)}
              onChange={() => patch({ sourceIds: toggle(draft.sourceIds, source.id) })}
            />
            {source.name}
          </label>
        ))}
      </fieldset>
      <div className="grid gap-3 sm:grid-cols-2">
        <label className="flex flex-col gap-1.5 text-[13px] font-semibold">
          Vigencia desde
          <input
            type="date"
            className={`${inputClass} font-[JetBrains_Mono,Menlo,Consolas,monospace]`}
            value={draft.from}
            onChange={(event) => patch({ from: event.target.value })}
          />
        </label>
        <label className="flex flex-col gap-1.5 text-[13px] font-semibold">
          Vigencia hasta
          <input
            type="date"
            className={`${inputClass} font-[JetBrains_Mono,Menlo,Consolas,monospace]`}
            value={draft.to}
            onChange={(event) => patch({ to: event.target.value })}
          />
        </label>
      </div>
      <fieldset className="flex flex-col gap-2 border-0 p-0">
        <legend className="text-[13px] font-semibold">Destinatarios del cliente</legend>
        {taskRecipients.map((person) => (
          <label key={person.id} className="flex min-h-11 items-center gap-3 rounded-lg border border-[#D5DBE4] px-3 text-sm font-normal">
            <input
              type="checkbox"
              className="size-4 accent-[#26468A]"
              checked={draft.recipientIds.includes(person.id)}
              onChange={() =>
                patch({ recipientIds: toggle(draft.recipientIds, person.id) })
              }
            />
            <span>
              {person.name}
              <span className="text-[#596679]"> · {person.role}</span>
            </span>
          </label>
        ))}
      </fieldset>
      <section className="flex flex-col gap-3 rounded-xl border border-[#D5DBE4] bg-[#F5F7F9] p-4" aria-label="Horario de búsqueda">
        <p className="m-0 text-[13px] font-semibold">Horario de búsqueda</p>
        <p className="m-0 text-sm text-[#434E5F]">
          Es el horario del agente para {exampleSearch.client}. No se edita en cada tarea.
        </p>
        <div className="flex flex-wrap gap-2">
          {exampleSearch.days.map((day) => (
            <span
              key={day.name}
              className={`inline-flex size-11 items-center justify-center rounded-lg text-sm font-semibold ${day.on ? 'bg-[#26468A] text-white' : 'border border-[#738095] bg-white text-[#434E5F]'}`}
            >
              <span className="sr-only">{day.name}</span>
              <span aria-hidden>{day.label}</span>
            </span>
          ))}
        </div>
        <p className="m-0 font-[JetBrains_Mono,Menlo,Consolas,monospace] text-sm">
          Hora {exampleSearch.hour}
        </p>
      </section>
    </div>
  )
}
