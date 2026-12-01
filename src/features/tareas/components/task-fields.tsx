import type { ReactNode } from 'react'
import {
  exampleSearch,
  taskRecipients,
  taskSources,
} from '@/features/tareas/data/example-tasks'
import { Badge } from '@/shared/ui/badge'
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
  instructions: string
  from: string
  to: string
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
      <Field id={`${idPrefix}-instrucciones`} label="Instrucciones">
        <Textarea
          id={`${idPrefix}-instrucciones`}
          value={draft.instructions}
          onChange={(event) => patch({ instructions: event.target.value })}
        />
      </Field>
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
      <div className="grid gap-3 sm:grid-cols-2">
        <Field id={`${idPrefix}-desde`} label="Vigencia desde">
          <Input
            id={`${idPrefix}-desde`}
            type="date"
            value={draft.from}
            onChange={(event) => patch({ from: event.target.value })}
          />
        </Field>
        <Field id={`${idPrefix}-hasta`} label="Vigencia hasta">
          <Input
            id={`${idPrefix}-hasta`}
            type="date"
            value={draft.to}
            onChange={(event) => patch({ to: event.target.value })}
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
      <div className="space-y-2" aria-label="Horario de búsqueda">
        <Label>Horario de búsqueda</Label>
        <p className="text-xs text-norma-subtle">
          Es el horario del agente para {exampleSearch.client}. No se edita en
          cada tarea.
        </p>
        <div className="flex flex-wrap gap-1.5">
          {exampleSearch.days.map((day) => (
            <Badge key={day.name} variant={day.on ? 'accent' : 'inactive'}>
              <span className="sr-only">{day.name}</span>
              <span aria-hidden>{day.label}</span>
            </Badge>
          ))}
          <Badge variant="inactive">Hora {exampleSearch.hour}</Badge>
        </div>
      </div>
    </div>
  )
}
