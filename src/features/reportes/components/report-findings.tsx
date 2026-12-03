import { useState } from 'react'
import { MenuIcon } from '@/features/shell'
import {
  askFindingExample,
  setFindingCategory,
  setFindingsIncluded,
  type ExampleReport,
  type FindingCategory,
} from '@/features/reportes/data/example-reports'

const categories = [
  { id: 'todos', label: 'Todos' },
  { id: 'critico', label: 'Crítico' },
  { id: 'importante', label: 'Importante' },
  { id: 'posible', label: 'Posible interés' },
  { id: 'contexto', label: 'Contexto' },
] as const

const categoryClass: Record<FindingCategory, string> = {
  critico: 'bg-[#FFE3DF] text-[#950911]',
  importante: 'bg-[#FAEAD6] text-[#704300]',
  posible: 'bg-[#E3EDFF] text-[#18336D]',
  contexto: 'bg-[#EAEDF2] text-[#596679]',
}

const categoryLabel: Record<FindingCategory, string> = {
  critico: 'Crítico',
  importante: 'Importante',
  posible: 'Posible interés',
  contexto: 'Contexto',
}

export function ReportFindings({ report }: { report: ExampleReport }) {
  const [category, setCategory] = useState<(typeof categories)[number]['id']>('todos')
  const [onlyNew, setOnlyNew] = useState(false)
  const [source, setSource] = useState('todas')
  const [picked, setPicked] = useState<string[]>([])
  const locked = report.status !== 'espera'
  const sources = [...new Set(report.findings.map((finding) => finding.source))]
  const visible = report.findings.filter((finding) => {
    if (category !== 'todos' && finding.category !== category) return false
    if (onlyNew && !finding.nuevo) return false
    if (source !== 'todas' && finding.source !== source) return false
    return true
  })
  const included = report.findings.filter((finding) => finding.included).length
  const news = report.findings.filter((finding) => finding.nuevo).length
  const selected = visible.filter((finding) => picked.includes(finding.id))
  const filtering = category !== 'todos' || onlyNew || source !== 'todas'

  function togglePick(id: string) {
    setPicked((current) =>
      current.includes(id) ? current.filter((item) => item !== id) : [...current, id],
    )
  }

  return (
    <section className="flex flex-col gap-4" aria-labelledby="hallazgos">
      <div className="flex flex-wrap items-end justify-between gap-2">
        <h2
          id="hallazgos"
          className="m-0 font-[Montserrat,Arial,sans-serif] text-xl leading-7 font-semibold"
        >
          Hallazgos
        </h2>
        <p className="m-0 text-[13px] text-[#596679]">
          {report.findings.length} encontrados · {included} en el reporte
        </p>
      </div>
      <div className="flex flex-col gap-3 rounded-2xl border border-[#D5DBE4] bg-white p-4">
        <div className="flex flex-wrap gap-1 rounded-[10px] bg-[#EAEDF2] p-1" role="group" aria-label="Filtrar por categoría">
          {categories.map((item) => {
            const count =
              item.id === 'todos'
                ? report.findings.length
                : report.findings.filter((finding) => finding.category === item.id).length
            const on = category === item.id
            return (
              <button
                key={item.id}
                type="button"
                aria-pressed={on}
                className={`h-9 cursor-pointer rounded-[7px] border-0 px-3 text-[13px] ${on ? 'bg-white font-semibold text-[#142744] shadow-[0_1px_3px_rgba(20,39,68,0.12)]' : 'bg-transparent font-medium text-[#434E5F]'}`}
                onClick={() => setCategory(item.id)}
              >
                {item.label} <span className="text-[#596679]">{count}</span>
              </button>
            )
          })}
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            aria-pressed={onlyNew}
            className={`inline-flex h-8 cursor-pointer items-center rounded-lg border px-3 text-[13px] font-semibold ${onlyNew ? 'border-[#B4286A] bg-[#FFE3ED] text-[#911152]' : 'border-[#738095] bg-white text-[#142744]'}`}
            onClick={() => setOnlyNew((value) => !value)}
          >
            Solo nuevos ({news})
          </button>
          <label className="sr-only" htmlFor="filtro-fuente">
            Fuente
          </label>
          <select
            id="filtro-fuente"
            className="h-8 rounded-lg border border-[#738095] bg-white px-3 text-[13px] text-[#142744]"
            value={source}
            onChange={(event) => setSource(event.target.value)}
          >
            <option value="todas">Todas las fuentes</option>
            {sources.map((name) => (
              <option key={name} value={name}>
                {name}
              </option>
            ))}
          </select>
          {locked ? null : (
            <span className="flex flex-wrap items-center gap-2 sm:ml-auto">
              <button
                type="button"
                className="h-8 cursor-pointer rounded-lg border border-[#738095] bg-white px-3 text-[13px] font-semibold disabled:opacity-40"
                disabled={selected.length === 0}
                onClick={() => {
                  setFindingsIncluded(
                    report.id,
                    selected.map((finding) => finding.id),
                    true,
                  )
                  setPicked([])
                }}
              >
                Incluir{selected.length ? ` ${selected.length}` : ''}
              </button>
              <button
                type="button"
                className="h-8 cursor-pointer rounded-lg border border-[#738095] bg-white px-3 text-[13px] font-semibold disabled:opacity-40"
                disabled={selected.length === 0}
                onClick={() => {
                  setFindingsIncluded(
                    report.id,
                    selected.map((finding) => finding.id),
                    false,
                  )
                  setPicked([])
                }}
              >
                Sacar{selected.length ? ` ${selected.length}` : ''}
              </button>
            </span>
          )}
        </div>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="m-0 text-[13px] text-[#596679]">
            Mostrando {visible.length} de {report.findings.length}. Contexto no entra, salvo que lo incluyas.
          </p>
          {filtering ? (
            <button
              type="button"
              className="cursor-pointer border-0 bg-transparent text-[13px] font-semibold text-[#26468A]"
              onClick={() => {
                setCategory('todos')
                setOnlyNew(false)
                setSource('todas')
              }}
            >
              Quitar filtros
            </button>
          ) : null}
        </div>
      </div>
      {visible.length ? (
        visible.map((finding) => (
          <article
            key={finding.id}
            className={`flex flex-col gap-3 rounded-2xl border p-4 ${finding.included ? 'border-[#D5DBE4] bg-white' : 'border-dashed border-[#B4BECE] bg-[#F5F7F9]'}`}
          >
            <div className="flex flex-wrap items-center gap-2">
              {locked ? null : (
                <input
                  type="checkbox"
                  className="size-4 accent-[#26468A]"
                  checked={picked.includes(finding.id)}
                  aria-label={`Seleccionar ${finding.title}`}
                  onChange={() => togglePick(finding.id)}
                />
              )}
              <span
                className={`inline-flex h-7 items-center rounded-full px-3 text-[13px] font-semibold ${categoryClass[finding.category]}`}
              >
                {categoryLabel[finding.category]}
              </span>
              {finding.included ? null : (
                <span className="inline-flex h-7 items-center rounded-full bg-[#EAEDF2] px-3 text-[13px] font-semibold text-[#596679]">
                  Fuera del reporte
                </span>
              )}
              {finding.nuevo ? (
                <span className="inline-flex h-6 items-center rounded-full bg-[#FFE3ED] px-2 text-xs font-semibold text-[#911152]">
                  Nuevo
                </span>
              ) : null}
            </div>
            <div>
              <h3 className="m-0 text-base font-semibold">{finding.title}</h3>
              <p className="m-0 text-[13px] text-[#596679]">
                {finding.source} · {finding.date}
              </p>
            </div>
            {finding.example ? (
              <span className="inline-flex h-6 w-fit items-center rounded-full bg-[#F7E6FD] px-2 text-xs font-semibold text-[#6B2A80]">
                Ejemplo
              </span>
            ) : null}
            <p className="m-0 text-sm leading-5 text-[#434E5F]">{finding.detail}</p>
            <div className="flex flex-col gap-1 rounded-lg bg-[#F5F7F9] px-4 py-3">
              <p className="m-0 text-xs font-semibold tracking-[0.08em] text-[#596679] uppercase">
                Qué significa para {report.client}
              </p>
              <p className="m-0 text-sm leading-5 text-[#434E5F]">{finding.meaning}</p>
            </div>
            <div className="flex flex-col gap-2">
              <p className="m-0 text-xs font-semibold tracking-[0.08em] text-[#596679] uppercase">
                Fuentes de este hallazgo
              </p>
              <a
                href={finding.link}
                target="_blank"
                rel="noopener noreferrer"
                className="flex min-h-11 items-center gap-2.5 rounded-lg border border-[#D5DBE4] px-3 py-1.5 text-[#142744] no-underline hover:bg-[#F2F7FF]"
              >
                <span className="min-w-0 flex-1">
                  <span className="block text-sm font-medium">{finding.source}</span>
                  <span className="block truncate font-[JetBrains_Mono,Menlo,Consolas,monospace] text-xs text-[#26468A]">
                    {finding.link}
                  </span>
                </span>
                <MenuIcon name="ext" size={18} strokeWidth={1.75} className="shrink-0 text-[#596679]" />
                <span className="sr-only">abre la fuente original en otra pestaña</span>
              </a>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              {locked ? null : (
                <>
                  <label className="sr-only" htmlFor={`cat-${finding.id}`}>
                    Categoría
                  </label>
                  <select
                    id={`cat-${finding.id}`}
                    className="h-8 w-auto rounded-lg border border-[#738095] bg-white px-3 text-[13px] text-[#142744]"
                    value={finding.category}
                    aria-label={`Categoría de ${finding.title}`}
                    onChange={(event) =>
                      setFindingCategory(
                        report.id,
                        finding.id,
                        event.target.value as FindingCategory,
                      )
                    }
                  >
                    <option value="critico">Crítico</option>
                    <option value="importante">Importante</option>
                    <option value="posible">Posible interés</option>
                    <option value="contexto">Contexto</option>
                  </select>
                </>
              )}
              <button
                type="button"
                className="inline-flex h-8 cursor-pointer items-center rounded-lg border border-[#738095] bg-white px-3 text-[13px] font-semibold text-[#142744] hover:bg-[#F5F7F9] disabled:opacity-40"
                disabled={finding.example}
                onClick={() => askFindingExample(report.id, finding.id)}
              >
                Preguntar a NORMA
              </button>
              {locked ? null : (
                <button
                  type="button"
                  className="inline-flex h-8 cursor-pointer items-center rounded-lg border-0 bg-transparent px-3 text-[13px] font-semibold text-[#26468A] hover:bg-[#F2F7FF]"
                  onClick={() => setFindingsIncluded(report.id, [finding.id], !finding.included)}
                >
                  {finding.included ? 'Sacar del reporte' : 'Incluir en el reporte'}
                </button>
              )}
            </div>
          </article>
        ))
      ) : (
        <p className="m-0 rounded-2xl border border-dashed border-[#B4BECE] px-6 py-8 text-center font-semibold">
          Ningún hallazgo con estos filtros.
        </p>
      )}
    </section>
  )
}
