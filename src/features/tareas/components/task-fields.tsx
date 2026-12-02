import type { ReactNode } from 'react'
import {
  exampleSearch,
  taskRecipients,
  taskSources,
} from '@/features/tareas/data/example-tasks'
import { Badge } from '@/shared/ui/badge'
import { Button } from '@/shared/ui/button'
import { EntityLinkPicker } from '@/shared/ui/entity-link-picker'
import { Input } from '@/shared/ui/input'
import { Label } from '@/shared/ui/label'
import { Textarea } from '@/shared/ui/textarea'

export type TaskDraft = {
  name: string
  client: string
  theme: string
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

function searchScheduleText() {
  const names = exampleSearch.days.filter((day) => day.on).map((day) => day.name)
  const when =
    names.length <= 1
      ? (names[0] ?? '')
      : `${names.slice(0, -1).join(', ')} y ${names[names.length - 1]}`
  return `${when} a las ${exampleSearch.hour}`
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

  return (
    <div className="flex flex-col gap-4">
      <Field id={`${idPrefix}-nombre`} label="Nombre de la tarea">
        <Input
          id={`${idPrefix}-nombre`}
          value={draft.name}
          onChange={(event) => patch({ name: event.target.value })}
        />
      </Field>
      <div className="grid gap-3 sm:grid-cols-2">
        <Field id={`${idPrefix}-cliente`} label="Cliente">
          <Input
            id={`${idPrefix}-cliente`}
            value={draft.client}
            onChange={(event) => patch({ client: event.target.value })}
          />
        </Field>
        <Field id={`${idPrefix}-tema`} label="Tema">
          <Input
            id={`${idPrefix}-tema`}
            value={draft.theme}
            onChange={(event) => patch({ theme: event.target.value })}
          />
        </Field>
      </div>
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
        options={taskSources.map((source) => ({
          id: source.id,
          title: source.name,
        }))}
        selectedIds={draft.sourceIds}
        onChange={(sourceIds) => patch({ sourceIds })}
        searchPlaceholder="Buscar fuente"
        compact
        defaultOpen
      />
      <div className="space-y-2" aria-label="Horario de búsqueda">
        <Label>Horario de búsqueda</Label>
        <p className="text-sm text-norma-fg">
          Es el horario de búsqueda de {exampleSearch.client}: {searchScheduleText()}.
          Lo comparten sus tareas y no se edita en la tarea.
        </p>
      </div>
      <div className="space-y-2">
        <Label htmlFor={`${idPrefix}-corte`}>Pre-reporte</Label>
        <p className="text-xs text-norma-subtle">
          Días y hora en que se arma. Junta los hallazgos de las rondas hasta ese
          corte. No genera el PDF ni envía nada.
        </p>
        <div className="flex flex-wrap gap-2" role="group" aria-label="Días del pre-reporte">
          {reportWeek.map((day) => {
            const on = draft.reportDays.includes(day.id)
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
                      ? draft.reportDays.filter((item) => item !== day.id)
                      : [...draft.reportDays, day.id],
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
        selectedIds={draft.recipientIds}
        onChange={(recipientIds) => patch({ recipientIds })}
        searchPlaceholder="Buscar destinatario"
        compact
        defaultOpen
      />
    </div>
  )
}
