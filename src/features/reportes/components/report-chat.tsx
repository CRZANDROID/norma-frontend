import { useState, type FormEvent } from 'react'

type ChatLine = {
  mine: boolean
  text: string
}

export function ReportChat({ reportTitle }: { reportTitle: string }) {
  const [draft, setDraft] = useState('')
  const [lines, setLines] = useState<ChatLine[]>([])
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
      { mine: true, text: question },
      { mine: false, text: 'Este recuadro es de ejemplo. No responde de verdad.' },
    ])
    setDraft('')
  }

  function onSubmit(event: FormEvent) {
    event.preventDefault()
    ask(draft)
  }

  return (
    <section
      className="flex flex-col overflow-hidden rounded-2xl border border-[#D5DBE4] bg-white"
      aria-labelledby="chat-reporte"
    >
      <div className="border-b border-[#D5DBE4] px-5 py-4">
        <h2
          id="chat-reporte"
          className="m-0 font-[Montserrat,Arial,sans-serif] text-base leading-6 font-semibold"
        >
          Pregunta por este reporte
        </h2>
        <p className="m-0 text-[13px] text-[#596679]">Ejemplo. No responde de verdad.</p>
      </div>
      <div className="flex min-h-40 flex-col gap-3 px-5 py-4" aria-live="polite">
        {lines.length ? (
          lines.map((line, index) => (
            <p
              key={`${index}-${line.text}`}
              className={`m-0 max-w-[90%] rounded-2xl px-3 py-2 text-sm leading-5 ${line.mine ? 'self-end bg-[#E3EDFF] text-[#142744]' : 'self-start bg-[#F5F7F9] text-[#434E5F]'}`}
            >
              {line.text}
            </p>
          ))
        ) : (
          <p className="m-0 text-sm text-[#596679]">Escribe una pregunta sobre este reporte.</p>
        )}
      </div>
      <div className="flex flex-wrap gap-2 px-5">
        {suggestions.map((question) => (
          <button
            key={question}
            type="button"
            className="cursor-pointer rounded-full border border-[#D5DBE4] bg-white px-3 py-1 text-left text-[13px] text-[#434E5F] hover:bg-[#F5F7F9]"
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
          placeholder="Pregunta por este reporte"
          className="min-h-16 flex-1 rounded-lg border border-[#738095] px-3 py-2 text-sm outline-none focus:border-[#395EAD]"
          onChange={(event) => setDraft(event.target.value)}
        />
        <button
          type="submit"
          className="inline-flex h-10 cursor-pointer items-center rounded-lg border-0 bg-[#26468A] px-3 text-sm font-semibold text-white"
        >
          Enviar
        </button>
      </form>
    </section>
  )
}
