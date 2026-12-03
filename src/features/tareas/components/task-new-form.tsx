import { useState, type FormEvent } from 'react'
import {
  TaskFields,
  type TaskDraft,
} from '@/features/tareas/components/task-fields'
import { TaskWorkLayout } from '@/features/tareas/components/task-work-summary'
import { taskClients } from '@/features/tareas/data/example-tasks'
import { Button } from '@/shared/ui/button'
import { Modal } from '@/shared/ui/modal'

type TaskNewFormProps = {
  onClose: () => void
}

const emptyDraft: TaskDraft = {
  name: '',
  client: taskClients[0].name,
  pdfTitle: '',
  objective: '',
  reportDays: ['vie'],
  reportHour: '18:00',
  period: 'historia',
  periodYear: '2026',
  periodMonth: '11',
  periodFrom: '',
  periodTo: '',
  words: '',
  topics: '',
  sourceIds: [...taskClients[0].sourceIds],
  format: 'ejecutivo',
  requiresAuth: true,
  directedTo: 'Mariana Treviño',
  clientRecipients: ['Mariana Treviño', 'Jorge Salinas'],
  analystRecipients: ['Alejandra Mota'],
}

export function TaskNewForm({ onClose }: TaskNewFormProps) {
  const [draft, setDraft] = useState<TaskDraft>(emptyDraft)

  const canSave = draft.sourceIds.length > 0

  function onSubmit(event: FormEvent) {
    event.preventDefault()
    if (!canSave) return
    onClose()
  }

  return (
    <Modal
      open
      title="Nueva tarea"
      className="max-h-[min(92vh,960px)] w-[min(96vw,1200px)] overflow-y-auto"
      onOpenChange={(open) => {
        if (!open) onClose()
      }}
    >
      <form className="flex flex-col gap-4" onSubmit={onSubmit}>
        <TaskWorkLayout draft={draft}>
          <TaskFields draft={draft} onChange={setDraft} idPrefix="nueva" />
          {canSave ? null : (
            <p className="text-xs text-norma-subtle">
              Marca al menos una fuente para guardar.
            </p>
          )}
          <div className="flex justify-end gap-2">
            <Button type="button" variant="outline" onClick={onClose}>
              Cancelar
            </Button>
            <Button type="submit" disabled={!canSave}>
              Agregar tarea
            </Button>
          </div>
        </TaskWorkLayout>
      </form>
    </Modal>
  )
}
