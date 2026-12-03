import { useEffect, useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import {
  reportRiskLabel,
  reportStatusLabel,
  retryReport,
  type ExampleReport,
  type ReportStatus,
} from '@/features/reportes/data/example-reports'
import { MenuIcon } from '@/features/shell'
import { Modal } from '@/shared/ui/modal'

type ReportTableProps = {
  reports: ExampleReport[]
}

const counts = [
  { id: 'espera', label: 'Por autorizar', color: '#D28F0E' },
  { id: 'programado', label: 'Programados', color: '#395EAD' },
  { id: 'enviado', label: 'Enviados', color: '#0E794C' },
  { id: 'fallido', label: 'Envío fallido', color: '#B92323' },
] as const

const statusClass: Record<ReportStatus, string> = {
  espera: 'bg-[#FAEAD6] text-[#704300]',
  programado: 'bg-[#E3EDFF] text-[#18336D]',
  enviado: 'bg-[#E0F2E7] text-[#005F38]',
  fallido: 'bg-[#FFE3DF] text-[#950911]',
}

const riskClass = {
  critico: 'bg-[#FFE3DF] text-[#950911]',
  importante: 'bg-[#FAEAD6] text-[#704300]',
  posible: 'bg-[#E3EDFF] text-[#18336D]',
} as const

const iconButton =
  'inline-flex size-9 cursor-pointer items-center justify-center rounded-lg border-0 bg-transparent text-[#434E5F] hover:bg-[#E3EDFF] hover:text-[#18336D]'

function SentCell({ report }: { report: ExampleReport }) {
  if (report.status === 'espera') {
    return <span className="text-[#596679]">Pendiente</span>
  }
  return (
    <span className="block">
      <span className={report.status === 'programado' ? 'font-semibold' : undefined}>
        {report.authorizer || 'Envío directo'}
      </span>
      {report.sentAt ? (
        <span className="mt-0.5 block font-[JetBrains_Mono,Menlo,Consolas,monospace] text-xs text-[#596679]">
          {report.sentAt}
        </span>
      ) : null}
    </span>
  )
}

export function ReportTable({ reports }: ReportTableProps) {
  const [status, setStatus] = useState<ReportStatus | 'todos'>('todos')
  const [query, setQuery] = useState('')
  const [client, setClient] = useState('todos')
  const [preview, setPreview] = useState<ExampleReport | null>(null)
  const [download, setDownload] = useState<ExampleReport | null>(null)
  const [trace, setTrace] = useState<ExampleReport | null>(null)
  const clients = useMemo(
    () => [...new Set(reports.map((report) => report.client))],
    [reports],
  )
  const needle = query.trim().toLowerCase()
  const visible = reports.filter((report) => {
    if (status !== 'todos' && report.status !== status) return false
    if (client !== 'todos' && report.client !== client) return false
    if (!needle) return true
    return `${report.title} ${report.task} ${report.client} ${report.responsible} ${report.authorizer} ${report.period}`
      .toLowerCase()
      .includes(needle)
  })
  const filtering = status !== 'todos' || client !== 'todos' || needle.length > 0

  useEffect(() => {
    if (!trace) return
    function onKey(event: KeyboardEvent) {
      if (event.key === 'Escape') setTrace(null)
    }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [trace])

  return (
    <>
      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4" role="group" aria-label="Filtrar por estatus">
        {counts.map((item) => {
          const total = reports.filter((report) => report.status === item.id).length
          const pressed = status === item.id
          return (
            <button
              key={item.id}
              type="button"
              aria-pressed={pressed}
              className={`flex flex-col gap-0.5 rounded-xl border bg-white px-5 py-4 text-left ${pressed ? 'border-[#26468A] shadow-[inset_0_0_0_1px_#26468A]' : 'border-[#D5DBE4] hover:border-[#738095]'}`}
              onClick={() => setStatus((current) => (current === item.id ? 'todos' : item.id))}
            >
              <span className="inline-flex items-center gap-2 text-[13px] text-[#596679]">
                <span className="size-2 rotate-45" style={{ background: item.color }} />
                {item.label}
              </span>
              <b className="font-[Montserrat,Arial,sans-serif] text-[30px] leading-[38px]">
                {total}
              </b>
            </button>
          )
        })}
      </div>

      <section
        aria-label="Hoja de reportes"
        className="overflow-hidden rounded-2xl border border-[#D5DBE4] bg-white"
      >
        <div className="flex flex-wrap items-center gap-3 border-b border-[#D5DBE4] px-5 py-4">
          <div className="relative min-w-[220px] flex-1">
            <span className="pointer-events-none absolute top-2.5 left-3 text-[#596679]">
              <MenuIcon name="search" size={18} strokeWidth={1.75} />
            </span>
            <label htmlFor="buscar-reportes" className="sr-only">
              Buscar reportes
            </label>
            <input
              id="buscar-reportes"
              className="h-10 w-full rounded-lg border border-[#738095] bg-white pr-3 pl-10 text-sm outline-none placeholder:text-[#738095] focus:border-[#395EAD] focus:shadow-[0_0_0_3px_#C8DBFF]"
              value={query}
              placeholder="Buscar por reporte, tarea, cliente o persona"
              onChange={(event) => setQuery(event.target.value)}
            />
          </div>
          <label className="sr-only" htmlFor="filtro-cliente-reportes">
            Cliente
          </label>
          <select
            id="filtro-cliente-reportes"
            className="h-10 w-[220px] rounded-lg border border-[#738095] bg-white px-3 text-sm text-[#142744] outline-none focus:border-[#395EAD] focus:shadow-[0_0_0_3px_#C8DBFF]"
            value={client}
            onChange={(event) => setClient(event.target.value)}
          >
            <option value="todos">Todos los clientes</option>
            {clients.map((name) => (
              <option key={name} value={name}>
                {name}
              </option>
            ))}
          </select>
          {filtering ? (
            <button
              type="button"
              className="inline-flex h-10 cursor-pointer items-center rounded-lg border-0 bg-transparent px-3 text-sm font-semibold text-[#26468A] hover:bg-[#E3EDFF]"
              onClick={() => {
                setStatus('todos')
                setQuery('')
                setClient('todos')
              }}
            >
              Limpiar filtros
            </button>
          ) : null}
        </div>
        <div className="overflow-auto">
          <table className="w-full min-w-[1280px] border-separate border-spacing-0 text-sm">
            <caption className="sr-only">Reportes</caption>
            <thead>
              <tr className="bg-[#F5F7F9] text-left text-xs font-semibold tracking-[0.08em] text-[#596679] uppercase">
                <th className="h-11 w-12 px-3 text-center">#</th>
                <th className="h-11 px-3">Reporte</th>
                <th className="h-11 px-3">Cliente</th>
                <th className="h-11 px-3">Riesgo</th>
                <th className="h-11 px-3">Periodo</th>
                <th className="h-11 px-3 text-right">Hallazgos</th>
                <th className="h-11 px-3 text-center">Nuevos</th>
                <th className="h-11 px-3">Generado</th>
                <th className="h-11 px-3">Responsable</th>
                <th className="h-11 px-3">Autorizó y envió</th>
                <th className="h-11 px-3">Estatus</th>
                <th className="h-11 px-3 text-center">Opciones</th>
              </tr>
            </thead>
            <tbody>
              {visible.length ? (
                visible.map((report, index) => (
                  <tr key={report.id} className="hover:bg-[#F2F7FF]">
                    <td className="border-b border-[#EAEDF2] px-3 py-3 text-center font-[JetBrains_Mono,Menlo,Consolas,monospace] text-xs text-[#596679]">
                      {index + 1}
                    </td>
                    <td className="border-b border-[#EAEDF2] px-3 py-3">
                      <Link
                        to={`/reportes/${report.id}`}
                        className="font-semibold text-[#142744] underline decoration-[#B4BECE] underline-offset-3 hover:text-[#26468A]"
                      >
                        {report.title}
                      </Link>
                      <span className="mt-0.5 block text-[13px] text-[#596679]">
                        {report.task}
                      </span>
                    </td>
                    <td className="border-b border-[#EAEDF2] px-3 py-3">{report.client}</td>
                    <td className="border-b border-[#EAEDF2] px-3 py-3">
                      <span
                        className={`inline-flex h-7 items-center rounded-full px-3 text-[13px] font-semibold ${riskClass[report.risk]}`}
                      >
                        {reportRiskLabel(report.risk)}
                      </span>
                    </td>
                    <td className="border-b border-[#EAEDF2] px-3 py-3 font-[JetBrains_Mono,Menlo,Consolas,monospace] text-xs">
                      {report.period}
                    </td>
                    <td className="border-b border-[#EAEDF2] px-3 py-3 text-right font-[JetBrains_Mono,Menlo,Consolas,monospace] text-xs">
                      {report.findings.length}
                    </td>
                    <td className="border-b border-[#EAEDF2] px-3 py-3 text-center">
                      {report.news > 0 ? (
                        <span className="inline-flex h-6 min-w-6 items-center justify-center rounded-full bg-[#FFE3ED] px-2 text-xs font-semibold text-[#911152]">
                          {report.news}
                        </span>
                      ) : (
                        <span className="text-[#596679]">—</span>
                      )}
                    </td>
                    <td className="border-b border-[#EAEDF2] px-3 py-3 font-[JetBrains_Mono,Menlo,Consolas,monospace] text-xs">
                      {report.generated}
                    </td>
                    <td className="border-b border-[#EAEDF2] px-3 py-3">{report.responsible}</td>
                    <td className="border-b border-[#EAEDF2] px-3 py-3">
                      <SentCell report={report} />
                    </td>
                    <td className="border-b border-[#EAEDF2] px-3 py-3">
                      <span
                        className={`inline-flex h-7 items-center rounded-full px-3 text-[13px] font-semibold ${statusClass[report.status]}`}
                      >
                        {reportStatusLabel(report.status)}
                      </span>
                    </td>
                    <td className="border-b border-[#EAEDF2] px-3 py-3">
                      <span className="flex justify-center gap-0.5">
                        <Link
                          to={`/reportes/${report.id}`}
                          className={iconButton}
                          aria-label={
                            report.status === 'espera'
                              ? `Revisar y autorizar ${report.title}`
                              : `Abrir ${report.title}`
                          }
                          title={report.status === 'espera' ? 'Revisar y autorizar' : 'Abrir'}
                        >
                          <MenuIcon
                            name={report.status === 'espera' ? 'edit' : 'informes'}
                            size={18}
                            strokeWidth={1.75}
                          />
                        </Link>
                        <button
                          type="button"
                          className={iconButton}
                          aria-label={`Previsualizar ${report.title}`}
                          title="Previsualizar"
                          onClick={() => setPreview(report)}
                        >
                          <MenuIcon name="eye" size={18} strokeWidth={1.75} />
                        </button>
                        <button
                          type="button"
                          className={iconButton}
                          aria-label={`Descargar ${report.title}`}
                          title="Descargar"
                          onClick={() => setDownload(report)}
                        >
                          <MenuIcon name="down" size={18} strokeWidth={1.75} />
                        </button>
                        <button
                          type="button"
                          className={iconButton}
                          aria-label={`Ver trazabilidad de ${report.title}`}
                          title="Ver trazabilidad"
                          onClick={() => setTrace(report)}
                        >
                          <MenuIcon name="hist" size={18} strokeWidth={1.75} />
                        </button>
                        {report.status === 'fallido' ? (
                          <button
                            type="button"
                            className={`${iconButton} text-[#26468A]`}
                            aria-label={`Reintentar envío de ${report.title}`}
                            title="Reintentar envío"
                            onClick={() => retryReport(report.id)}
                          >
                            <MenuIcon name="send" size={18} strokeWidth={1.75} />
                          </button>
                        ) : null}
                      </span>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={12} className="px-8 py-8 text-center">
                    <p className="m-0 font-semibold">No hay reportes con estos filtros.</p>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
        <div className="border-t border-[#D5DBE4] bg-[#F5F7F9] px-5 py-3 text-[13px] text-[#596679]">
          Mostrando {visible.length} de {reports.length} reportes
        </div>
      </section>

      <Modal
        open={preview !== null}
        title="Vista previa"
        onOpenChange={(open) => {
          if (!open) setPreview(null)
        }}
      >
        {preview ? (
          <div className="flex flex-col gap-3 text-sm">
            <p className="m-0 text-[13px] text-[#596679]">{preview.client}</p>
            <p className="m-0 font-semibold text-[#142744]">{preview.title}</p>
            <p className="m-0 text-[#596679]">{preview.task}</p>
            <ul className="m-0 flex list-none flex-col gap-2 p-0">
              {preview.findings.map((finding) => (
                <li key={finding.title}>
                  <p className="m-0 font-semibold">{finding.title}</p>
                  <p className="m-0 text-[#434E5F]">{finding.detail}</p>
                </li>
              ))}
            </ul>
          </div>
        ) : null}
      </Modal>

      <Modal
        open={download !== null}
        title="Descargar"
        onOpenChange={(open) => {
          if (!open) setDownload(null)
        }}
      >
        <p className="m-0 text-sm text-[#434E5F]">
          Este ejemplo no trae un archivo.
        </p>
      </Modal>

      {trace ? (
        <div
          className="fixed inset-0 z-40 flex justify-end bg-[rgba(13,26,48,0.45)]"
          onClick={() => setTrace(null)}
        >
          <aside
            role="dialog"
            aria-modal="true"
            aria-labelledby="trazo-reporte"
            className="flex h-full w-full max-w-[500px] flex-col gap-5 overflow-y-auto bg-white p-6 text-[#142744] shadow-[0_18px_40px_rgba(20,39,68,0.18)]"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-3">
              <div>
                <h2
                  id="trazo-reporte"
                  className="m-0 font-[Montserrat,Arial,sans-serif] text-xl leading-7 font-semibold"
                >
                  Trazabilidad
                </h2>
                <p className="m-0 font-semibold text-[#434E5F]">{trace.title}</p>
              </div>
              <button
                type="button"
                className={iconButton}
                aria-label="Cerrar"
                onClick={() => setTrace(null)}
              >
                <MenuIcon name="x" size={20} strokeWidth={2} />
              </button>
            </div>
            <ol className="m-0 flex list-none flex-col gap-3 p-0">
              {trace.trace.map((entry) => (
                <li key={`${entry.at}-${entry.change}`} className="text-sm">
                  <span className="block font-[JetBrains_Mono,Menlo,Consolas,monospace] text-xs text-[#596679]">
                    {entry.at}
                  </span>
                  <span>
                    <span className="font-semibold">{entry.who}</span> {entry.change}
                  </span>
                </li>
              ))}
            </ol>
          </aside>
        </div>
      ) : null}
    </>
  )
}
