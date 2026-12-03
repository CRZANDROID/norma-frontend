export type NoticeDraft = {
  crit: boolean
  fin: boolean
  env: boolean
  dia: boolean
}

const items: { id: keyof NoticeDraft; label: string }[] = [
  {
    id: 'crit',
    label: 'Por correo, de inmediato, cuando una tarea encuentre un hallazgo crítico nuevo',
  },
  {
    id: 'fin',
    label: 'Por correo, cuando una tarea deje un reporte por autorizar',
  },
  {
    id: 'env',
    label: 'Por correo, cuando alguien del equipo envíe un reporte al cliente',
  },
  { id: 'dia', label: 'Resumen diario por correo a las 8:00 a.m.' },
]

type ConfigNoticesProps = {
  notices: NoticeDraft
  onChange: (next: NoticeDraft) => void
  onSave: () => void
}

export function ConfigNotices({ notices, onChange, onSave }: ConfigNoticesProps) {
  return (
    <section
      className="flex flex-col gap-3 rounded-2xl border border-[#D5DBE4] bg-white p-5"
      aria-labelledby="avisos"
    >
      <h2
        id="avisos"
        className="m-0 font-[Montserrat,Arial,sans-serif] text-base leading-6 font-semibold"
      >
        Avisos
      </h2>
      <p className="m-0 text-[13px] text-[#596679]">Llegan por correo. No son avisos del teléfono.</p>
      {items.map((item) => (
        <label key={item.id} className="flex min-h-11 items-start gap-3 text-sm">
          <input
            type="checkbox"
            className="mt-1 size-4 accent-[#26468A]"
            checked={notices[item.id]}
            onChange={() => onChange({ ...notices, [item.id]: !notices[item.id] })}
          />
          {item.label}
        </label>
      ))}
      <button
        type="button"
        className="mt-2 inline-flex h-10 w-fit cursor-pointer items-center rounded-lg border border-[#738095] bg-white px-4 text-sm font-semibold"
        onClick={onSave}
      >
        Guardar avisos
      </button>
    </section>
  )
}
