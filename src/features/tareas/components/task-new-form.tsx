import { useState, type FormEvent } from 'react'
import {
  TaskFields,
  type TaskDraft,
} from '@/features/tareas/components/task-fields'
import { Button } from '@/shared/ui/button'
import { Modal } from '@/shared/ui/modal'

type TaskNewFormProps = {
  onClose: () => void
}

const emptyDraft: TaskDraft = {
  name: '',
  client: 'Coca-Cola México',
  theme: '',
  pdfTitle: '',
  objective: '',
  instructions: '',
  from: '',
  to: '',
  words: '',
  topics: '',
  sourceIds: [],
  recipientIds: [],
}

export function TaskNewForm({ onClose }: TaskNewFormProps) {
  const [draft, setDraft] = useState<TaskDraft>(emptyDraft)

  function onSubmit(event: FormEvent) {
    event.preventDefault()
    onClose()
  }

  return (
    <Modal
      open
      title="Nueva tarea"
      description="En la maqueta no se guarda."
      className="max-h-[min(90vh,860px)] w-[min(92vw,640px)] overflow-y-auto"
      onOpenChange={(open) => {
        if (!open) onClose()
      }}
    >
      <form className="flex flex-col gap-4" onSubmit={onSubmit}>
        <TaskFields draft={draft} onChange={setDraft} idPrefix="nueva" />
        <div className="flex justify-end gap-2">
          <Button type="button" variant="outline" onClick={onClose}>
            Cancelar
          </Button>
          <Button type="submit">Agregar tarea</Button>
        </div>
      </form>
    </Modal>
  )
}
