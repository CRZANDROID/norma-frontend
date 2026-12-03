import { useState, type FormEvent } from 'react'
import { MenuIcon } from '@/features/shell'

type SourceNewKind = 'web' | 'documento'
type SourceOrigin = 'oficial' | 'noticiero'

const kinds: { id: SourceNewKind; label: string }[] = [
  { id: 'web', label: 'Página web (enlace)' },
  { id: 'documento', label: 'Documento (PDF o Word)' },
]

const scopes = ['Federal', 'Presidencia', 'Nuevo León', 'Jalisco', 'Ciudad de México']

const inputClass =
  'h-10 w-full rounded-lg border border-[#738095] bg-white px-3 text-sm text-[#142744] outline-none focus:border-[#395EAD] focus:shadow-[0_0_0_3px_#C8DBFF]'

type SourceNewFormProps = {
  onClose: () => void
}

export function SourceNewForm({ onClose }: SourceNewFormProps) {
  const [kind, setKind] = useState<SourceNewKind>('web')
  const [origin, setOrigin] = useState<SourceOrigin>('oficial')
  const [name, setName] = useState('')
  const [link, setLink] = useState('')
  const [scope, setScope] = useState(scopes[0])
  const [fileName, setFileName] = useState('')
  const [until, setUntil] = useState('')
  const [error, setError] = useState(false)
  const isFile = kind !== 'web'

  function onSubmit(event: FormEvent) {
    event.preventDefault()
    const missing = isFile ? !fileName : !name.trim() || !link.trim()
    if (missing) {
      setError(true)
      return
    }
    onClose()
  }

  return (
    <form
      className="flex flex-col gap-4 rounded-2xl border border-[#D5DBE4] bg-white p-5"
      aria-labelledby="nueva-fuente"
      onSubmit={onSubmit}
    >
      <h2
        id="nueva-fuente"
        className="m-0 font-[Montserrat,Arial,sans-serif] text-base leading-6 font-semibold"
      >
        Nueva fuente
      </h2>
      <label className="flex max-w-xs flex-col gap-1.5 text-[13px] font-semibold" htmlFor="tipo-nueva">
        Tipo
        <select
          id="tipo-nueva"
          className={inputClass}
          value={kind}
          onChange={(event) => {
            setKind(event.target.value as SourceNewKind)
            setError(false)
            setFileName('')
          }}
        >
          {kinds.map((item) => (
            <option key={item.id} value={item.id}>
              {item.label}
            </option>
          ))}
        </select>
      </label>
      <fieldset className="m-0 flex flex-col gap-1.5 border-0 p-0">
        <legend className="p-0 text-[13px] font-semibold">Es</legend>
        <div className="flex w-fit gap-1 rounded-[10px] bg-[#EAEDF2] p-1" role="group" aria-label="Oficial o noticiero">
          {(
            [
              ['oficial', 'Oficial'],
              ['noticiero', 'Noticiero'],
            ] as const
          ).map(([id, label]) => {
            const on = origin === id
            return (
              <button
                key={id}
                type="button"
                aria-pressed={on}
                className={`h-9 cursor-pointer rounded-[7px] border-0 px-3 text-[13px] ${on ? 'bg-white font-semibold text-[#142744] shadow-[0_1px_3px_rgba(20,39,68,0.12)]' : 'bg-transparent font-medium text-[#434E5F]'}`}
                onClick={() => setOrigin(id)}
              >
                {label}
              </button>
            )
          })}
        </div>
      </fieldset>
      {isFile ? (
        <div className="grid gap-4 md:grid-cols-3">
          <div className="flex flex-col gap-1.5 text-[13px] font-semibold">
            Archivo
            {fileName ? (
              <span className="flex min-h-10 items-center gap-2 text-sm font-medium">
                {fileName}
                <button
                  type="button"
                  className="cursor-pointer border-0 bg-transparent text-[13px] font-semibold text-[#26468A]"
                  onClick={() => setFileName('')}
                >
                  Cambiar
                </button>
              </span>
            ) : (
              <label className="inline-flex h-10 w-fit cursor-pointer items-center rounded-lg border border-[#738095] bg-white px-3 text-sm font-semibold">
                Cargar desde mi equipo
                <input
                  type="file"
                  accept=".pdf,.doc,.docx,application/pdf,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document"
                  className="sr-only"
                  onChange={(event) => {
                    setFileName(event.target.files?.[0]?.name ?? '')
                    setError(false)
                  }}
                />
              </label>
            )}
            <span className="text-xs font-medium text-[#596679]">
              PDF o Word, hasta 25 MB. Si el documento está en una página, agrégala como página web.
            </span>
          </div>
          <label className="flex flex-col gap-1.5 text-[13px] font-semibold" htmlFor="nombre-archivo">
            Nombre (opcional)
            <input
              id="nombre-archivo"
              className={inputClass}
              value={name}
              placeholder={fileName || 'Se usa el nombre del archivo'}
              onChange={(event) => setName(event.target.value)}
            />
          </label>
          <label className="flex flex-col gap-1.5 text-[13px] font-semibold" htmlFor="vigente-hasta">
            Vigente hasta (opcional)
            <input
              id="vigente-hasta"
              type="date"
              className={`${inputClass} font-[JetBrains_Mono,Menlo,Consolas,monospace]`}
              value={until}
              onChange={(event) => setUntil(event.target.value)}
            />
            <span className="text-xs font-medium text-[#596679]">
              Al vencer, deja de usarse y aparece como aviso.
            </span>
          </label>
        </div>
      ) : (
        <div className="grid gap-4 md:grid-cols-3">
          <label className="flex flex-col gap-1.5 text-[13px] font-semibold" htmlFor="nombre-web">
            Nombre
            <input
              id="nombre-web"
              className={inputClass}
              value={name}
              placeholder="Periódico Oficial de Nuevo León"
              onChange={(event) => {
                setName(event.target.value)
                setError(false)
              }}
            />
          </label>
          <label className="flex flex-col gap-1.5 text-[13px] font-semibold" htmlFor="enlace-web">
            Enlace
            <input
              id="enlace-web"
              className={`${inputClass} font-[JetBrains_Mono,Menlo,Consolas,monospace]`}
              value={link}
              placeholder="https://sistec.nl.gob.mx/periodico"
              onChange={(event) => {
                setLink(event.target.value)
                setError(false)
              }}
            />
          </label>
          <label className="flex flex-col gap-1.5 text-[13px] font-semibold" htmlFor="alcance-web">
            Alcance
            <select
              id="alcance-web"
              className={inputClass}
              value={scope}
              onChange={(event) => setScope(event.target.value)}
            >
              {scopes.map((item) => (
                <option key={item}>{item}</option>
              ))}
            </select>
          </label>
        </div>
      )}
      {error ? (
        <p className="m-0 text-sm font-medium text-[#B92323]">
          {isFile ? 'Carga el archivo del documento.' : 'Escribe el nombre y el enlace de la fuente.'}
        </p>
      ) : null}
      <p className="m-0 text-xs text-[#596679]">Este ejemplo no guarda la fuente.</p>
      <div className="flex justify-end gap-2">
        <button
          type="button"
          className="inline-flex h-10 cursor-pointer items-center rounded-lg border border-[#738095] bg-white px-4 text-sm font-semibold"
          onClick={onClose}
        >
          Cancelar
        </button>
        <button
          type="submit"
          className="inline-flex h-10 cursor-pointer items-center gap-2 rounded-lg border-0 bg-[#26468A] px-4 text-sm font-semibold text-white hover:bg-[#18336D]"
        >
          <MenuIcon name="plus" size={16} strokeWidth={1.75} />
          Agregar al catálogo
        </button>
      </div>
    </form>
  )
}
