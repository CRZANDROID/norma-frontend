import { Link } from 'react-router-dom'
import {
  reportStatusLabel,
  type ExampleReport,
} from '@/features/reportes/data/example-reports'

type ReportTableProps = {
  reports: ExampleReport[]
}

const statusClass = {
  espera: 'bg-[#FAEAD6] text-[#704300]',
  enviado: 'bg-[#E0F2E7] text-[#005F38]',
} as const

export function ReportTable({ reports }: ReportTableProps) {
  return (
    <section
      aria-label="Reportes"
      className="overflow-hidden rounded-2xl border border-[#D5DBE4] bg-white"
    >
      <div className="overflow-auto">
        <table className="w-full min-w-[720px] border-separate border-spacing-0 text-sm">
          <caption className="sr-only">Reportes</caption>
          <thead>
            <tr className="bg-[#F5F7F9] text-left text-xs font-semibold tracking-[0.08em] text-[#596679] uppercase">
              <th className="h-11 px-3">Tarea</th>
              <th className="h-11 px-3">Cliente</th>
              <th className="h-11 px-3">Periodo</th>
              <th className="h-11 px-3">Formato</th>
              <th className="h-11 px-3">Estado</th>
            </tr>
          </thead>
          <tbody>
            {reports.map((report) => (
              <tr key={report.id} className="hover:bg-[#F2F7FF]">
                <td className="border-b border-[#EAEDF2] px-3 py-3">
                  <Link
                    to={`/reportes/${report.id}`}
                    className="font-semibold text-[#142744] underline decoration-[#B4BECE] underline-offset-3 hover:text-[#26468A]"
                  >
                    {report.task}
                  </Link>
                </td>
                <td className="border-b border-[#EAEDF2] px-3 py-3">{report.client}</td>
                <td className="border-b border-[#EAEDF2] px-3 py-3">{report.period}</td>
                <td className="border-b border-[#EAEDF2] px-3 py-3">{report.format}</td>
                <td className="border-b border-[#EAEDF2] px-3 py-3">
                  <span
                    className={`inline-flex h-7 items-center rounded-full px-3 text-[13px] font-semibold ${statusClass[report.status]}`}
                  >
                    {reportStatusLabel(report.status)}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="border-t border-[#D5DBE4] bg-[#F5F7F9] px-5 py-3 text-[13px] text-[#596679]">
        Mostrando {reports.length} de {reports.length} reportes
      </div>
    </section>
  )
}
