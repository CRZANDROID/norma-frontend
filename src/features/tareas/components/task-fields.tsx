import { useState, type ReactNode } from 'react'
import {
  updateClientSearch,
  useExampleClients,
} from '@/features/clients/rework/data/example-clients'
import { exampleSession } from '@/features/inicio'
import {
  taskAnalysts,
  taskClientByName,
  taskClients,
  taskSources,
} from '@/features/tareas/data/example-tasks'
import { Badge } from '@/shared/ui/badge'
import { Button } from '@/shared/ui/button'
import { EntityLinkPicker } from '@/shared/ui/entity-link-picker'
import { Input } from '@/shared/ui/input'
import { Label } from '@/shared/ui/label'
import { Select } from '@/shared/ui/select'
import { Textarea } from '@/shared/ui/textarea'

export type TaskDraft = {
  name: string
  client: string
  pdfTitle: string
  objective: string
  reportDays: string[]
  reportHour: string
  period: 'anio' | 'mes' | 'hoy' | 'rango' | 'historia'
  periodYear: string
  periodMonth: string
  periodFrom: string
  periodTo: string
  words: string
  topics: string
  sourceIds: string[]
  format: 'ejecutivo' | 'detallado' | 'corto'
  directedTo: string
  clientRecipients: string[]
  analystRecipients: string[]
}

const periodOptions = [
  { id: 'anio', label: 'Por año' },
  { id: 'mes', label: 'Por mes' },
  { id: 'hoy', label: 'A partir de hoy' },
  { id: 'rango', label: 'Rango' },
  { id: 'historia', label: 'Toda la historia' },
] as const

const periodMonths = [
  ['1', 'Enero'],
  ['2', 'Febrero'],
  ['3', 'Marzo'],
  ['4', 'Abril'],
  ['5', 'Mayo'],
  ['6', 'Junio'],
  ['7', 'Julio'],
  ['8', 'Agosto'],
  ['9', 'Septiembre'],
  ['10', 'Octubre'],
  ['11', 'Noviembre'],
  ['12', 'Diciembre'],
] as const

const periodYears = ['2024', '2025', '2026']

const reportFormats = [
  { id: 'ejecutivo', label: 'Ejecutivo' },
  { id: 'detallado', label: 'Detallado' },
  { id: 'corto', label: 'Corto' },
] as const

function chipsOf(value: string) {
  return value
    .split(',')
    .map((item) => item.trim())
    .filter(Boolean)
}

function Block({
  id,
  title,
  hint,
  children,
}: {
  id: string
  title: string
  hint?: string
  children: ReactNode
}) {
  return (
    <section
      className="flex flex-col gap-4 rounded-2xl border border-[#D5DBE4] bg-[#F5F7F9] p-5"
      aria-labelledby={id}
    >
      <div className="flex flex-col gap-1">
        <h2
          id={id}
          className="m-0 font-[Montserrat,Arial,sans-serif] text-base leading-6 font-semibold text-[#142744]"
        >
          {title}
        </h2>
        {hint ? <p className="m-0 text-[13px] leading-5 text-[#596679]">{hint}</p> : null}
      </div>
      {children}
    </section>
  )
}

function Field({
  id,
  label,
  children,
}: {
  id: string
  label: string
  children: ReactNode
}) {
  return (
    <div className="space-y-1.5">
      <Label htmlFor={id}>{label}</Label>
      {children}
    </div>
  )
}

function SuggestionChips({
  label,
  value,
  tone,
}: {
  label: string
  value: string
  tone: 'signal' | 'accent'
}) {
  return (
    <div className="space-y-1.5">
      <p className="text-xs text-norma-subtle">{label}</p>
      <div className="flex flex-wrap gap-1.5">
        {chipsOf(value).map((item) => (
          <Badge key={item} variant={tone}>
            {item}
          </Badge>
        ))}
      </div>
    </div>
  )
}

const reportWeek = [
  { id: 'lun', label: 'Lun' },
  { id: 'mar', label: 'Mar' },
  { id: 'mie', label: 'Mié' },
  { id: 'jue', label: 'Jue' },
  { id: 'vie', label: 'Vie' },
  { id: 'sab', label: 'Sáb' },
  { id: 'dom', label: 'Dom' },
]

type TaskFieldsProps = {
  draft: TaskDraft
  onChange: (next: TaskDraft) => void
  idPrefix: string
  clientLocked?: boolean
}

export function TaskFields({
  draft,
  onChange,
  idPrefix,
  clientLocked = false,
}: TaskFieldsProps) {
  const reportDays = draft.reportDays ?? []
  const [editingSearch, setEditingSearch] = useState(false)
  const clients = useExampleClients()
  const clientContacts =
    clients.find((item) => item.name === draft.client)?.contacts ?? []
  const clientRecord = taskClientByName(draft.client)
  const searchDayIds = reportWeek
    .filter((_, index) => clientRecord.days[index])
    .map((day) => day.id)

  function setClientSearch(partial: { searchDays?: string[]; searchHour?: string }) {
    updateClientSearch(clientRecord.name, partial)
  }
  const clientSources = taskSources.filter((source) =>
    clientRecord.sourceIds.includes(source.id),
  )

  function patch(partial: Partial<TaskDraft>) {
    onChange({ ...draft, ...partial })
  }

  function chooseClient(name: string) {
    setEditingSearch(false)
    const next = taskClientByName(name)
    const people = clients.find((item) => item.name === name)?.contacts ?? []
    patch({
      client: next.name,
      sourceIds: [...next.sourceIds],
      directedTo: people[0]?.name ?? '',
      clientRecipients: people.map((person) => person.name),
    })
  }

  function toggleName(list: string[], name: string) {
    return list.includes(name) ? list.filter((item) => item !== name) : [...list, name]
  }

  return (
    <div className="flex flex-col gap-4">
      <Block id={`${idPrefix}-s1`} title="1. Cliente, nombre y objetivo">
      <Field id={`${idPrefix}-nombre`} label="Nombre de la tarea">
        <Input
          id={`${idPrefix}-nombre`}
          value={draft.name}
          onChange={(event) => patch({ name: event.target.value })}
        />
      </Field>
      <Field id={`${idPrefix}-cliente`} label="Cliente">
        <Select
          id={`${idPrefix}-cliente`}
          value={draft.client}
          disabled={clientLocked}
          options={taskClients.map((item) => ({
            value: item.name,
            label: item.name,
          }))}
          onValueChange={chooseClient}
        />
      </Field>
      <Field id={`${idPrefix}-pdf`} label="Título del PDF">
        <Input
          id={`${idPrefix}-pdf`}
          value={draft.pdfTitle}
          onChange={(event) => patch({ pdfTitle: event.target.value })}
        />
      </Field>
      <Field id={`${idPrefix}-objetivo`} label="Objetivo">
        <Textarea
          id={`${idPrefix}-objetivo`}
          className="min-h-20"
          value={draft.objective}
          onChange={(event) => patch({ objective: event.target.value })}
        />
      </Field>
      <div className="space-y-3">
        <p className="text-xs text-norma-subtle">Salen de ese texto.</p>
        <SuggestionChips label="Palabras" value={draft.words} tone="signal" />
        <SuggestionChips label="Temas" value={draft.topics} tone="accent" />
      </div>
      </Block>
      <Block
        id={`${idPrefix}-s2`}
        title="2. Dónde buscar"
        hint="Las fuentes de este cliente. Se desmarcan las que esta tarea no usa."
      >
      <EntityLinkPicker
        label="Fuentes del cliente"
        options={clientSources.map((source) => ({
          id: source.id,
          title: source.name,
        }))}
        selectedIds={draft.sourceIds ?? []}
        onChange={(sourceIds) => patch({ sourceIds })}
        searchPlaceholder="Buscar fuente"
        compact
        defaultOpen
      />
      </Block>
      <Block
        id={`${idPrefix}-s3`}
        title="3. Horario"
        hint="El de búsqueda es del cliente. El pre-reporte es solo de esta tarea."
      >
      <div className="space-y-3">
        <p className="m-0 text-[13px] font-semibold text-[#142744]">Periodo del pre-reporte</p>
        <div
          className="inline-flex flex-wrap gap-1 self-start rounded-[10px] bg-[#EAEDF2] p-1"
          role="group"
          aria-label="Periodo del pre-reporte"
        >
          {periodOptions.map((item) => (
            <button
              key={item.id}
              type="button"
              aria-pressed={draft.period === item.id}
              className={`h-9 cursor-pointer rounded-[7px] border-0 px-3.5 text-[13px] ${draft.period === item.id ? 'bg-white font-semibold text-[#142744] shadow-[0_1px_3px_rgba(20,39,68,0.12)]' : 'bg-transparent font-medium text-[#434E5F]'}`}
              onClick={() => patch({ period: item.id })}
            >
              {item.label}
            </button>
          ))}
        </div>
        {draft.period === 'anio' ? (
          <Field id={`${idPrefix}-periodo-anio`} label="Año">
            <Select
              id={`${idPrefix}-periodo-anio`}
              value={draft.periodYear}
              options={periodYears.map((year) => ({ value: year, label: year }))}
              onValueChange={(periodYear) => patch({ periodYear })}
            />
          </Field>
        ) : null}
        {draft.period === 'mes' ? (
          <div className="grid gap-3 sm:grid-cols-2">
            <Field id={`${idPrefix}-periodo-mes`} label="Mes">
              <Select
                id={`${idPrefix}-periodo-mes`}
                value={draft.periodMonth}
                options={periodMonths.map(([value, label]) => ({ value, label }))}
                onValueChange={(periodMonth) => patch({ periodMonth })}
              />
            </Field>
            <Field id={`${idPrefix}-periodo-anio-mes`} label="Año">
              <Select
                id={`${idPrefix}-periodo-anio-mes`}
                value={draft.periodYear}
                options={periodYears.map((year) => ({ value: year, label: year }))}
                onValueChange={(periodYear) => patch({ periodYear })}
              />
            </Field>
          </div>
        ) : null}
        {draft.period === 'rango' ? (
          <div className="grid gap-3 sm:grid-cols-2">
            <Field id={`${idPrefix}-periodo-desde`} label="Desde">
              <Input
                id={`${idPrefix}-periodo-desde`}
                type="date"
                value={draft.periodFrom}
                onChange={(event) => patch({ periodFrom: event.target.value })}
              />
            </Field>
            <Field id={`${idPrefix}-periodo-hasta`} label="Hasta">
              <Input
                id={`${idPrefix}-periodo-hasta`}
                type="date"
                value={draft.periodTo}
                onChange={(event) => patch({ periodTo: event.target.value })}
              />
            </Field>
          </div>
        ) : null}
        <p className="m-0 text-xs leading-5 text-[#596679]">
          Entran hallazgos cuya fecha publicada cae aquí, si la página todavía
          los muestra cuando se lee. Si la página ya se actualizó y esa
          información ya no está, no hay forma de traerla. Toda la historia no
          filtra por fecha.
        </p>
      </div>
      <div className="space-y-2">
        <Label htmlFor={`${idPrefix}-busqueda`}>Horario de búsqueda</Label>
        <label className="flex items-start gap-2 text-xs text-norma-subtle">
          <input
            type="checkbox"
            className="mt-0.5 size-4 accent-[#26468A]"
            checked={editingSearch}
            onChange={(event) => setEditingSearch(event.target.checked)}
          />
          Modificarlo cambia el inicio de todas las tareas de ese cliente.
        </label>
        <div className="flex flex-wrap gap-2" role="group" aria-label="Días de búsqueda">
          {reportWeek.map((day, index) => {
            const on = clientRecord.days[index] ?? false
            return (
              <Button
                key={day.id}
                type="button"
                size="sm"
                variant={on ? 'default' : 'outline'}
                aria-pressed={on}
                disabled={!editingSearch}
                onClick={() =>
                  setClientSearch({
                    searchDays: on
                      ? searchDayIds.filter((item) => item !== day.id)
                      : [...searchDayIds, day.id],
                  })
                }
              >
                {day.label}
              </Button>
            )
          })}
        </div>
        <Field id={`${idPrefix}-busqueda`} label="Hora de búsqueda">
          <Input
            id={`${idPrefix}-busqueda`}
            type="time"
            value={clientRecord.hour}
            disabled={!editingSearch}
            onChange={(event) => setClientSearch({ searchHour: event.target.value })}
          />
        </Field>
      </div>
      <div className="space-y-2">
        <Label htmlFor={`${idPrefix}-corte`}>Pre-reporte</Label>
        <p className="text-xs text-norma-subtle">
          Es solo de esta tarea. Junta los hallazgos de las rondas hasta ese
          corte. No genera el PDF ni envía nada.
        </p>
        <div className="flex flex-wrap gap-2" role="group" aria-label="Días del pre-reporte">
          {reportWeek.map((day) => {
            const on = reportDays.includes(day.id)
            return (
              <Button
                key={day.id}
                type="button"
                size="sm"
                variant={on ? 'default' : 'outline'}
                aria-pressed={on}
                onClick={() =>
                  patch({
                    reportDays: on
                      ? reportDays.filter((item) => item !== day.id)
                      : [...reportDays, day.id],
                  })
                }
              >
                {day.label}
              </Button>
            )
          })}
        </div>
        <Field id={`${idPrefix}-corte`} label="Hora del pre-reporte">
          <Input
            id={`${idPrefix}-corte`}
            type="time"
            value={draft.reportHour}
            onChange={(event) => patch({ reportHour: event.target.value })}
          />
        </Field>
      </div>
      </Block>
      <Block
        id={`${idPrefix}-s4`}
        title="4. Reporte y envío"
        hint="Qué incluye el reporte y quién lo recibe."
      >
        <div className="grid gap-4 sm:grid-cols-2">
          <Field id={`${idPrefix}-formato`} label="Formato del reporte">
            <Select
              id={`${idPrefix}-formato`}
              value={draft.format}
              options={reportFormats.map((item) => ({
                value: item.id,
                label: item.label,
              }))}
              onValueChange={(format) =>
                patch({ format: format as TaskDraft['format'] })
              }
            />
            <p className="text-xs text-norma-subtle">Una sola elección para toda la tarea.</p>
          </Field>
          <div className="space-y-1.5">
            <Label>Responsable</Label>
            <div className="flex min-h-10 items-center gap-2">
              <span className="flex size-8 items-center justify-center rounded-full bg-[linear-gradient(45deg,#395EAD,#883FA0_50%,#D34784)] text-xs font-semibold text-white">
                {exampleSession.initials}
              </span>
              <span className="text-sm font-semibold text-[#142744]">{exampleSession.name}</span>
            </div>
            <p className="text-xs text-norma-subtle">
              Es quien tiene la sesión activa. Solo se muestra.
            </p>
          </div>
        </div>
        <Field id={`${idPrefix}-dirigido`} label="Dirigido a">
          <Select
            id={`${idPrefix}-dirigido`}
            value={draft.directedTo}
            options={clientContacts.map((person) => ({
              value: person.name,
              label: `${person.name}${person.role ? ` · ${person.role}` : ''}`,
            }))}
            onValueChange={(directedTo) => patch({ directedTo })}
          />
          <p className="text-xs text-norma-subtle">
            Su nombre y cargo encabezan el reporte. Siempre lo recibe.
          </p>
        </Field>
        <div className="grid gap-4 sm:grid-cols-2">
          <fieldset className="m-0 flex flex-col gap-1 border-0 p-0">
            <legend className="p-0 text-[13px] font-semibold text-[#142744]">
              Contactos del cliente que lo reciben
            </legend>
            {clientContacts.map((person) => (
              <label key={person.name} className="flex min-h-11 items-start gap-3 py-1 text-sm">
                <input
                  type="checkbox"
                  className="mt-1 size-4 accent-[#26468A]"
                  checked={(draft.clientRecipients ?? []).includes(person.name)}
                  onChange={() =>
                    patch({
                      clientRecipients: toggleName(draft.clientRecipients ?? [], person.name),
                    })
                  }
                />
                <span className="flex flex-col">
                  <span>
                    {person.name}
                    {person.role ? (
                      <span className="text-[#596679]"> · {person.role}</span>
                    ) : null}
                  </span>
                  <span className="font-[JetBrains_Mono,Menlo,Consolas,monospace] text-xs text-[#596679]">
                    {person.email}
                  </span>
                </span>
              </label>
            ))}
          </fieldset>
          <fieldset className="m-0 flex flex-col gap-1 border-0 p-0">
            <legend className="p-0 text-[13px] font-semibold text-[#142744]">
              Analistas que también lo reciben
            </legend>
            {taskAnalysts.map((name) => (
              <label key={name} className="flex min-h-11 items-center gap-3 py-1 text-sm">
                <input
                  type="checkbox"
                  className="size-4 accent-[#26468A]"
                  checked={(draft.analystRecipients ?? []).includes(name)}
                  onChange={() =>
                    patch({
                      analystRecipients: toggleName(draft.analystRecipients ?? [], name),
                    })
                  }
                />
                <span>
                  {name}
                  {name === exampleSession.name ? (
                    <span className="text-[#596679]"> (tú)</span>
                  ) : null}
                </span>
              </label>
            ))}
            <p className="m-0 text-xs text-[#596679]">
              Incluido el responsable. Solo reciben. No autorizan.
            </p>
          </fieldset>
        </div>
      </Block>
    </div>
  )
}
