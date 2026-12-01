import { useState, type FormEvent } from 'react'
import {
  TaskFields,
  type TaskDraft,
} from '@/features/tareas/components/task-fields'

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
    <div
      className="fixed inset-0 z-40 flex items-start justify-center overflow-y-auto bg-[rgba(13,26,48,0.45)] px-4 py-8"
      onClick={onClose}
    >
      <form
        role="dialog"
        aria-modal="true"
        aria-labelledby="nueva-tarea"
        className="flex w-full max-w-[720px] flex-col gap-4 rounded-3xl bg-white p-6 text-[#142744] shadow-[0_18px_40px_rgba(20,39,68,0.18)]"
        onClick={(event) => event.stopPropagation()}
        onSubmit={onSubmit}
      >
        <div className="flex items-start justify-between gap-3">
          <h2
            id="nueva-tarea"
            className="m-0 font-[Montserrat,Arial,sans-serif] text-xl leading-7 font-semibold"
          >
            Nueva tarea
          </h2>
          <button
            type="button"
            className="text-sm font-semibold text-[#26468A]"
            onClick={onClose}
          >
            Cerrar
          </button>
        </div>
        <TaskFields draft={draft} onChange={setDraft} idPrefix="nueva" />
        <p className="m-0 text-xs text-[#596679]">En la maqueta no se guarda.</p>
        <div className="flex justify-end gap-2">
          <button
            type="button"
            className="inline-flex h-10 items-center rounded-lg border border-[#738095] bg-white px-4 text-sm font-semibold"
            onClick={onClose}
          >
            Cancelar
          </button>
          <button
            type="submit"
            className="inline-flex h-10 items-center rounded-lg border-0 bg-[#26468A] px-4 text-sm font-semibold text-white"
          >
            Agregar tarea
          </button>
        </div>
      </form>
    </div>
  )
}
