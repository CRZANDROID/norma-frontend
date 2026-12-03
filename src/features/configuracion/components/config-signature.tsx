type ConfigSignatureProps = {
  name: string
  grado: string
  cargo: string
  cedula: string
  mail: string
  tel: string
  signature: string
  onChange: (signature: string) => void
}

export function ConfigSignature({
  name,
  grado,
  cargo,
  cedula,
  mail,
  tel,
  signature,
  onChange,
}: ConfigSignatureProps) {
  return (
    <section
      className="flex flex-col gap-4 rounded-2xl border border-[#D5DBE4] bg-white p-5"
      aria-labelledby="mi-firma"
    >
      <div>
        <h2
          id="mi-firma"
          className="m-0 font-[Montserrat,Arial,sans-serif] text-base leading-6 font-semibold"
        >
          Mi firma
        </h2>
        <p className="m-0 text-[13px] text-[#596679]">
          Se coloca en los reportes que autorizas. Usa un PNG con fondo transparente, firmado en
          tinta oscura.
        </p>
      </div>
      <div className="flex flex-wrap gap-2">
        <label className="inline-flex h-10 cursor-pointer items-center rounded-lg border border-[#738095] bg-white px-3 text-sm font-semibold">
          {signature ? 'Cambiar firma' : 'Cargar firma (PNG)'}
          <input
            type="file"
            accept="image/png"
            className="sr-only"
            onChange={(event) => {
              const file = event.target.files?.[0]
              if (!file) return
              onChange(URL.createObjectURL(file))
            }}
          />
        </label>
        {signature ? (
          <button
            type="button"
            className="inline-flex h-10 cursor-pointer items-center rounded-lg border-0 bg-transparent px-3 text-sm font-semibold text-[#26468A]"
            onClick={() => onChange('')}
          >
            Quitar
          </button>
        ) : null}
      </div>
      <div className="rounded-xl border border-dashed border-[#B4BECE] bg-white p-6 text-[12.5px] leading-6">
        <p className="m-0 text-xs font-semibold tracking-[0.08em] text-[#596679] uppercase">
          Así aparece en el reporte
        </p>
        <p className="m-0 mt-3">Atentamente,</p>
        <div className="mt-2 mb-1.5 flex h-[66px] w-[260px] items-end border-b border-[#142744]">
          {signature ? (
            <img src={signature} alt="Tu firma" className="max-h-[62px] max-w-[250px]" />
          ) : (
            <span className="font-['Segoe_Script','Brush_Script_MT',cursive] text-[40px] leading-none text-[#18336D] -rotate-3">
              {name}
            </span>
          )}
        </div>
        <p className="m-0 font-semibold">
          {grado ? `${grado} ` : ''}
          {name}
        </p>
        <p className="m-0">{cargo || 'Cargo'}</p>
        {cedula ? <p className="m-0 text-[11px] text-[#596679]">Cédula profesional {cedula}</p> : null}
        <p className="m-0 text-[11px] text-[#596679]">
          {mail}
          {tel ? ` · ${tel}` : ''}
        </p>
        <p className="m-0 font-semibold">NORMA · Consultoría en regulación sanitaria</p>
        {signature ? null : (
          <p className="m-0 mt-3 text-[13px] text-[#596679]">
            Mientras no cargues tu firma, se usa tu nombre en letra manuscrita.
          </p>
        )}
      </div>
    </section>
  )
}
