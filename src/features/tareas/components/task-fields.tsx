import { useState, type ReactNode } from 'react'
import {
  updateClientSearch,
  useExampleClients,
} from '@/features/clients/rework/data/example-clients'
import {
  taskClientByName,
  taskClients,
  taskRecipients,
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
  words: string
  topics: string
  sourceIds: string[]
  recipientIds: string[]
}

function chipsOf(value: string) {
  return value
    .split(',')
    .map((item) => item.trim())
    .filter(Boolean)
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
  useExampleClients()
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
    patch({ client: next.name, sourceIds: [...next.sourceIds] })
  }

  return (
    <div className="flex flex-col gap-4">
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
      <EntityLinkPicker
        label="Destinatarios del cliente"
        options={taskRecipients.map((person) => ({
          id: person.id,
          title: person.name,
          subtitle: person.role,
        }))}
        selectedIds={draft.recipientIds ?? []}
        onChange={(recipientIds) => patch({ recipientIds })}
        searchPlaceholder="Buscar destinatario"
        compact
        defaultOpen
      />
    </div>
  )
}
