type TaskGuideProps = {
  onDismiss: () => void
}

export function TaskGuide({ onDismiss }: TaskGuideProps) {
  return (
    <section
      aria-labelledby="guia-tareas"
      className="flex flex-wrap items-start justify-between gap-4 rounded-xl border border-[#C8DBFF] bg-[#F2F7FF] px-5 py-4 text-[#142744]"
    >
      <div>
        <h2
          id="guia-tareas"
          className="m-0 font-[Montserrat,Arial,sans-serif] text-base leading-6 font-semibold"
        >
          Cómo funciona Tareas
        </h2>
        <ol className="mt-2 list-decimal space-y-1 pl-5 text-sm leading-[22px] text-[#434E5F]">
          <li>Eliges el cliente y escribes el objetivo. De ahí salen las palabras.</li>
          <li>El agente busca en el horario del cliente.</li>
          <li>El pre-reporte junta lo publicado en el periodo que elegiste.</li>
          <li>El reporte se arma en Reportes. Si requiere autorización, espera. Si no, se envía.</li>
        </ol>
      </div>
      <button
        type="button"
        className="inline-flex h-8 cursor-pointer items-center rounded-lg border border-[#738095] bg-white px-3 text-[13px] font-semibold text-[#142744] hover:bg-[#F5F7F9]"
        onClick={onDismiss}
      >
        Entendido
      </button>
    </section>
  )
}
