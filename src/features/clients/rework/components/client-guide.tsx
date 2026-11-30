type ClientGuideProps = {
  onDismiss: () => void
}

export function ClientGuide({ onDismiss }: ClientGuideProps) {
  return (
    <section
      aria-labelledby="guia-clientes"
      className="flex flex-wrap items-start justify-between gap-4 rounded-xl border border-[#C8DBFF] bg-[#F2F7FF] px-5 py-4 text-[#142744]"
    >
      <div>
        <h2
          id="guia-clientes"
          className="m-0 font-[Montserrat,Arial,sans-serif] text-base leading-6 font-semibold"
        >
          Cómo funciona Clientes
        </h2>
        <ol className="mt-2 list-decimal space-y-1 pl-5 text-sm leading-[22px] text-[#434E5F]">
          <li>Registra los datos fiscales y a todos los contactos que reciben reportes.</li>
          <li>Marca al contacto principal: a él se dirigen los reportes por defecto.</li>
          <li>Desde cada fila puedes abrir la ficha de ese cliente.</li>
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
