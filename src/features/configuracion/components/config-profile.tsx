const degrees = ['', 'Lic.', 'Mtra.', 'Mtro.', 'Dra.', 'Dr.', 'Ing.', 'Q.F.B.']

const inputClass =
  'h-10 w-full rounded-lg border border-[#738095] bg-white px-3 text-sm text-[#142744] outline-none focus:border-[#395EAD] focus:shadow-[0_0_0_3px_#C8DBFF]'

export type ProfileDraft = {
  grado: string
  cargo: string
  cedula: string
  mail: string
  tel: string
  photo: string
}

type ConfigProfileProps = {
  name: string
  initials: string
  draft: ProfileDraft
  onChange: (next: ProfileDraft) => void
}

export function ConfigProfile({ name, initials, draft, onChange }: ConfigProfileProps) {
  return (
    <section
      className="flex flex-col gap-4 rounded-2xl border border-[#D5DBE4] bg-white p-5"
      aria-labelledby="mi-perfil"
    >
      <h2
        id="mi-perfil"
        className="m-0 font-[Montserrat,Arial,sans-serif] text-base leading-6 font-semibold"
      >
        Mi perfil
      </h2>
      <div className="flex flex-wrap items-center gap-4">
        <span className="flex size-[88px] items-center justify-center overflow-hidden rounded-full bg-[linear-gradient(45deg,#395EAD,#883FA0_50%,#D34784)] text-[28px] font-semibold text-white">
          {draft.photo ? (
            <img src={draft.photo} alt="Tu foto de perfil" className="size-full object-cover" />
          ) : (
            initials
          )}
        </span>
        <div className="flex flex-col gap-2">
          <div className="flex flex-wrap gap-2">
            <label className="inline-flex h-8 cursor-pointer items-center rounded-lg border border-[#738095] bg-white px-3 text-[13px] font-semibold">
              {draft.photo ? 'Cambiar foto' : 'Cargar foto'}
              <input
                type="file"
                accept="image/png,image/jpeg"
                className="sr-only"
                onChange={(event) => {
                  const file = event.target.files?.[0]
                  if (!file) return
                  onChange({ ...draft, photo: URL.createObjectURL(file) })
                }}
              />
            </label>
            {draft.photo ? (
              <button
                type="button"
                className="inline-flex h-8 cursor-pointer items-center rounded-lg border-0 bg-transparent px-3 text-[13px] font-semibold text-[#26468A]"
                onClick={() => onChange({ ...draft, photo: '' })}
              >
                Quitar
              </button>
            ) : null}
          </div>
          <span className="text-xs text-[#596679]">JPG o PNG, cuadrada, hasta 2 MB.</span>
        </div>
      </div>
      <div className="grid gap-3 sm:grid-cols-[120px_1fr]">
        <label className="flex flex-col gap-1.5 text-[13px] font-semibold" htmlFor="titulo">
          Título
          <select
            id="titulo"
            className={inputClass}
            value={draft.grado}
            onChange={(event) => onChange({ ...draft, grado: event.target.value })}
          >
            {degrees.map((item) => (
              <option key={item || 'ninguno'} value={item}>
                {item || 'Ninguno'}
              </option>
            ))}
          </select>
        </label>
        <label className="flex flex-col gap-1.5 text-[13px] font-semibold" htmlFor="nombre">
          Nombre completo
          <input id="nombre" className={inputClass} value={name} readOnly />
          <span className="text-xs font-medium text-[#596679]">
            Para cambiar tu nombre, pide apoyo a la administración.
          </span>
        </label>
      </div>
      <div className="grid gap-3 sm:grid-cols-2">
        <label className="flex flex-col gap-1.5 text-[13px] font-semibold" htmlFor="cargo">
          Cargo
          <input
            id="cargo"
            className={inputClass}
            value={draft.cargo}
            placeholder="Especialista en Regulación Sanitaria"
            onChange={(event) => onChange({ ...draft, cargo: event.target.value })}
          />
        </label>
        <label className="flex flex-col gap-1.5 text-[13px] font-semibold" htmlFor="cedula">
          Cédula profesional (opcional)
          <input
            id="cedula"
            className={`${inputClass} font-[JetBrains_Mono,Menlo,Consolas,monospace]`}
            inputMode="numeric"
            value={draft.cedula}
            placeholder="12345678"
            onChange={(event) => onChange({ ...draft, cedula: event.target.value })}
          />
        </label>
        <label className="flex flex-col gap-1.5 text-[13px] font-semibold" htmlFor="correo">
          Correo
          <input
            id="correo"
            type="email"
            className={`${inputClass} font-[JetBrains_Mono,Menlo,Consolas,monospace]`}
            value={draft.mail}
            onChange={(event) => onChange({ ...draft, mail: event.target.value })}
          />
          <span className="text-xs font-medium text-[#596679]">También es tu usuario para entrar.</span>
        </label>
        <label className="flex flex-col gap-1.5 text-[13px] font-semibold" htmlFor="telefono">
          Teléfono
          <input
            id="telefono"
            type="tel"
            className={`${inputClass} font-[JetBrains_Mono,Menlo,Consolas,monospace]`}
            value={draft.tel}
            placeholder="+52 55 1234 5678"
            onChange={(event) => onChange({ ...draft, tel: event.target.value })}
          />
        </label>
      </div>
    </section>
  )
}
