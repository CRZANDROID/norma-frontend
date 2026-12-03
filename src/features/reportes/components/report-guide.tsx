type ReportGuideProps = {
  onDismiss: () => void
}

export function ReportGuide({ onDismiss }: ReportGuideProps) {
  return (
    <section
      aria-labelledby="guia-reportes"
      className="flex flex-wrap items-start justify-between gap-4 rounded-xl border border-[#C8DBFF] bg-[#F2F7FF] px-5 py-4 text-[#142744]"
    >
      <div>
        <h2
          id="guia-reportes"
          className="m-0 font-[Montserrat,Arial,sans-serif] text-base leading-6 font-semibold"
        >
          Cómo funciona Reportes
        </h2>
        <ol className="mt-2 list-decimal space-y-1 pl-5 text-sm leading-[22px] text-[#434E5F]">
          <li>Abre el nombre para ver los hallazgos.</li>
          <li>Por autorizar espera aquí hasta que alguien lo suelte.</li>
          <li>Enviado y programado solo se consultan. Si el envío falló, se puede reintentar.</li>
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
