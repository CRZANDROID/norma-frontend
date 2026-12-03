type SourceGuideProps = {
  onDismiss: () => void
}

export function SourceGuide({ onDismiss }: SourceGuideProps) {
  return (
    <section
      aria-labelledby="guia-fuentes"
      className="flex flex-wrap items-start justify-between gap-4 rounded-xl border border-[#C8DBFF] bg-[#F2F7FF] px-5 py-4 text-[#142744]"
    >
      <div>
        <h2
          id="guia-fuentes"
          className="m-0 font-[Montserrat,Arial,sans-serif] text-base leading-6 font-semibold"
        >
          Cómo funciona Fuentes
        </h2>
        <ol className="mt-2 list-decimal space-y-1 pl-5 text-sm leading-[22px] text-[#434E5F]">
          <li>Web, PDF y Word se leen.</li>
          <li>YouTube, redes, video y audio se muestran y todavía no se leen.</li>
          <li>Un documento puede tener fecha de vigencia.</li>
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
