import { useState, type FormEvent, type KeyboardEvent } from 'react'
import mark from '@/features/shell/assets/norma-mark.svg'
import { MenuIcon } from '@/features/shell'

type ChatLine = {
  mine: boolean
  who: string
  at: string
  text: string
}

const sample: ChatLine = {
  mine: false,
  who: 'NORMA',
  at: '14:10',
  text: 'Puedes preguntar por este reporte. Este recuadro es de ejemplo y no responde de verdad.',
}

export function ReportChat({ reportTitle }: { reportTitle: string }) {
  const [draft, setDraft] = useState('')
  const [lines, setLines] = useState<ChatLine[]>([sample])
  const suggestions = [
    `¿Qué hallazgo pesa más en ${reportTitle}?`,
    '¿De qué fuente salió esto?',
    '¿Qué queda fuera del reporte?',
  ]

  function ask(text: string) {
    const question = text.trim()
    if (!question) return
    setLines((current) => [
      ...current,
      { mine: true, who: 'Alejandra Mota', at: '14:10', text: question },
      {
        mine: false,
        who: 'NORMA',
        at: '14:10',
        text: 'Este recuadro es de ejemplo. No responde de verdad.',
      },
    ])
    setDraft('')
  }

  function onSubmit(event: FormEvent) {
    event.preventDefault()
    ask(draft)
  }

  function onKeyDown(event: KeyboardEvent<HTMLTextAreaElement>) {
    if (event.key === 'Enter' && !event.shiftKey) {
      event.preventDefault()
      ask(draft)
    }
  }

  return (
    <section
      className="flex flex-col overflow-hidden rounded-2xl border border-[#D5DBE4] bg-white"
      aria-labelledby="chat-reporte"
    >
      <div className="flex items-center gap-3 border-b border-[#D5DBE4] px-5 py-4">
        <img src={mark} alt="" className="size-8" />
        <div className="min-w-0 flex-1">
          <h2
            id="chat-reporte"
            className="m-0 font-[Montserrat,Arial,sans-serif] text-base leading-6 font-semibold text-[#142744]"
          >
            Pregunta por este reporte
          </h2>
          <p className="m-0 text-[13px] text-[#596679]">Ejemplo. No responde de verdad.</p>
        </div>
      </div>
      <div
        className="flex max-h-[520px] min-h-40 flex-col gap-3.5 overflow-y-auto bg-[#F5F7F9] px-5 py-5"
        aria-live="polite"
      >
        {lines.map((line, index) => (
          <div
            key={`${index}-${line.text}`}
            className={`flex max-w-[92%] flex-col gap-1 ${line.mine ? 'self-end items-end' : 'self-start'}`}
          >
            <p className="m-0 text-xs text-[#596679]">
              {line.who}{' '}
              <span className="font-[JetBrains_Mono,Menlo,Consolas,monospace]">{line.at}</span>
            </p>
            <div
              className={`rounded-xl px-3.5 py-3 text-sm leading-5 ${line.mine ? 'border border-[#26468A] bg-[#26468A] text-white' : 'border border-[#D5DBE4] bg-white text-[#142744]'}`}
            >
              {line.text}
            </div>
          </div>
        ))}
      </div>
      <div className="flex flex-wrap gap-1.5 px-5 pt-3">
        {suggestions.map((question) => (
          <button
            key={question}
            type="button"
            className="min-h-8 cursor-pointer rounded-full border border-[#D5DBE4] bg-white px-3 py-1 text-left text-[13px] leading-5 font-medium text-[#26468A] hover:bg-[#F2F7FF]"
            onClick={() => ask(question)}
          >
            {question}
          </button>
        ))}
      </div>
      <form className="flex items-end gap-2 px-5 py-4" onSubmit={onSubmit}>
        <label className="sr-only" htmlFor="pregunta-reporte">
          Pregunta sobre este reporte
        </label>
        <textarea
          id="pregunta-reporte"
          rows={2}
          value={draft}
          placeholder="Pide detalles o fuentes de este reporte"
          className="min-h-16 flex-1 rounded-lg border border-[#738095] bg-white px-3 py-2 text-sm outline-none focus:border-[#395EAD] focus:shadow-[0_0_0_3px_#C8DBFF]"
          onChange={(event) => setDraft(event.target.value)}
          onKeyDown={onKeyDown}
        />
        <button
          type="submit"
          aria-label="Enviar mensaje"
          className="inline-flex size-12 shrink-0 cursor-pointer items-center justify-center rounded-lg border-0 bg-[#26468A] text-white hover:bg-[#18336D]"
        >
          <MenuIcon name="send" size={18} strokeWidth={1.75} />
        </button>
      </form>
    </section>
  )
}
