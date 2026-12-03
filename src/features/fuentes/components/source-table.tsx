import { useState } from 'react'
import {
  exampleSources,
  sourceFilters,
  sourceIsRead,
  sourceKindLabel,
  sourceReadLabel,
  type SourceKind,
} from '@/features/fuentes/data/example-sources'

const readClass = {
  lee: 'bg-[#E0F2E7] text-[#005F38]',
  fallas: 'bg-[#FAEAD6] text-[#704300]',
  no: 'bg-[#EAEDF2] text-[#596679]',
} as const

export function SourceTable() {
  const [kind, setKind] = useState<(typeof sourceFilters)[number]['id']>('todas')
  const visible =
    kind === 'todas'
      ? exampleSources
      : exampleSources.filter((source) => source.kind === (kind as SourceKind))
  const failing = exampleSources.filter((source) => source.read === 'fallas').length

  return (
    <>
      {failing ? (
        <p className="m-0 rounded-xl border border-[#F2D6B0] bg-[#FDF6EC] px-4 py-3 text-sm text-[#563100]">
          {failing} {failing === 1 ? 'fuente con fallas' : 'fuentes con fallas'} en su última
          lectura. Las demás siguen leyéndose.
        </p>
      ) : null}
      <div className="flex flex-wrap items-end gap-4 rounded-2xl border border-[#D5DBE4] bg-white px-5 py-4">
        <div className="flex flex-col gap-2">
          <p id="tipo-fuente" className="m-0 text-[13px] font-semibold text-[#142744]">
            Tipo
          </p>
          <div
            className="flex flex-wrap gap-1 rounded-[10px] bg-[#EAEDF2] p-1"
            role="group"
            aria-labelledby="tipo-fuente"
          >
            {sourceFilters.map((item) => {
              const on = kind === item.id
              return (
                <button
                  key={item.id}
                  type="button"
                  aria-pressed={on}
                  className={`h-9 cursor-pointer rounded-[7px] border-0 px-3 text-[13px] ${on ? 'bg-white font-semibold text-[#142744] shadow-[0_1px_3px_rgba(20,39,68,0.12)]' : 'bg-transparent font-medium text-[#434E5F]'}`}
                  onClick={() => setKind(item.id)}
                >
                  {item.label}
                </button>
              )
            })}
          </div>
        </div>
        <p className="m-0 text-sm text-[#596679] sm:ml-auto">
          {visible.length} {visible.length === 1 ? 'fuente' : 'fuentes'}
        </p>
      </div>
      <section
        aria-label="Catálogo de fuentes"
        className="overflow-hidden rounded-2xl border border-[#D5DBE4] bg-white"
      >
        <div className="overflow-auto">
          <table className="w-full min-w-[980px] border-separate border-spacing-0 text-sm">
            <caption className="sr-only">Fuentes</caption>
            <thead>
              <tr className="bg-[#F5F7F9] text-left text-xs font-semibold tracking-[0.08em] text-[#596679] uppercase">
                <th className="h-11 px-3">Fuente</th>
                <th className="h-11 px-3">Tipo</th>
                <th className="h-11 px-3">Alcance</th>
                <th className="h-11 px-3">La usan</th>
                <th className="h-11 px-3">Vigencia o última lectura</th>
                <th className="h-11 px-3">Estado</th>
              </tr>
            </thead>
            <tbody>
              {visible.map((source) => {
                const read = sourceIsRead(source.kind) ? source.read : 'no'
                return (
                <tr key={source.id} className="hover:bg-[#F2F7FF]">
                  <td className="border-b border-[#EAEDF2] px-3 py-3">
                    <span className="block font-semibold">{source.name}</span>
                    {source.link ? (
                      <a
                        href={source.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="block truncate font-[JetBrains_Mono,Menlo,Consolas,monospace] text-xs text-[#26468A]"
                      >
                        {source.link.replace(/^https?:\/\//, '')}
                      </a>
                    ) : (
                      <span className="text-[13px] text-[#596679]">Archivo cargado</span>
                    )}
                  </td>
                  <td className="border-b border-[#EAEDF2] px-3 py-3">
                    <span className="inline-flex h-7 items-center rounded-full bg-[#EAEDF2] px-3 text-[13px] font-semibold text-[#142744]">
                      {sourceKindLabel[source.kind]}
                    </span>
                  </td>
                  <td className="border-b border-[#EAEDF2] px-3 py-3">{source.scope}</td>
                  <td className="border-b border-[#EAEDF2] px-3 py-3 text-[#434E5F]">
                    {source.usedBy
                      ? `${source.usedBy} ${source.usedBy === 1 ? 'tarea' : 'tareas'}`
                      : 'Ninguna'}
                  </td>
                  <td className="border-b border-[#EAEDF2] px-3 py-3 font-[JetBrains_Mono,Menlo,Consolas,monospace] text-xs">
                    {source.when}
                  </td>
                  <td className="border-b border-[#EAEDF2] px-3 py-3">
                    <span
                      className={`inline-flex h-7 items-center rounded-full px-3 text-[13px] font-semibold ${readClass[read]}`}
                    >
                      {sourceReadLabel[read]}
                    </span>
                  </td>
                </tr>
                )
              })}
            </tbody>
          </table>
        </div>
      </section>
    </>
  )
}
