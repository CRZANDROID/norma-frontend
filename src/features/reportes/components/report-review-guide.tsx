type ReportReviewGuideProps = {
  onDismiss: () => void
}

export function ReportReviewGuide({ onDismiss }: ReportReviewGuideProps) {
  return (
    <section
      aria-labelledby="guia-informe"
      className="flex flex-wrap items-start justify-between gap-4 rounded-xl border border-[#C8DBFF] bg-[#F2F7FF] px-5 py-4 text-[#142744]"
    >
      <div>
        <h2
          id="guia-informe"
          className="m-0 font-[Montserrat,Arial,sans-serif] text-base leading-6 font-semibold"
        >
          Cómo revisar un reporte
        </h2>
        <ol className="mt-2 list-decimal space-y-1 pl-5 text-sm leading-[22px] text-[#434E5F]">
          <li>Arriba ves cómo se generó.</li>
          <li>Filtra por categoría, por fuente o solo nuevos, e incluye o saca hallazgos.</li>
          <li>Cuando esté listo, da clic en Autorizar y enviar.</li>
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
