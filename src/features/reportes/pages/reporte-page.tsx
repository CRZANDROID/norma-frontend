import { Link, useNavigate, useParams } from 'react-router-dom'
import {
  authorizeReport,
  reportStatusLabel,
  useExampleReports,
} from '@/features/reportes/data/example-reports'
import { exampleSession } from '@/features/inicio'
import { ProposalShell } from '@/features/shell'
import { Button } from '@/shared/ui/button'
import { useAuthStore } from '@/store/auth-store'

const statusClass = {
  espera: 'bg-[#FAEAD6] text-[#704300]',
  programado: 'bg-[#E3EDFF] text-[#18336D]',
  enviado: 'bg-[#E0F2E7] text-[#005F38]',
  fallido: 'bg-[#FFE3DF] text-[#950911]',
} as const

export function ReportePage() {
  const { reporteId } = useParams()
  const navigate = useNavigate()
  const clear = useAuthStore((state) => state.clear)
  const reports = useExampleReports()
  const report = reports.find((item) => item.id === reporteId) ?? null

  function salir() {
    clear()
    navigate('/login', { replace: true })
  }

  return (
    <ProposalShell session={exampleSession} onLogout={salir} crumb="Reportes">
      <main
        id="vista"
        tabIndex={-1}
        className="mx-auto flex w-full max-w-[1480px] flex-col gap-6 px-4 py-8 sm:px-8"
      >
        {!report ? (
          <div className="rounded-2xl border border-dashed border-[#B4BECE] px-6 py-10 text-center">
            <p className="m-0 font-semibold">Ese reporte no está en el ejemplo.</p>
            <Link
              to="/reportes"
              className="mt-3 inline-flex text-sm font-semibold text-[#26468A]"
            >
              Volver a la lista
            </Link>
          </div>
        ) : (
          <>
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <p className="m-0 text-[13px] text-[#596679]">
                  {report.client} · {report.task}
                </p>
                <h1 className="m-0 font-[Montserrat,Arial,sans-serif] text-[30px] leading-[38px] font-bold">
                  {report.title}
                </h1>
                <p className="mt-1 text-sm text-[#434E5F]">
                  {report.period} · {report.format}
                </p>
              </div>
              <span
                className={`inline-flex h-7 items-center rounded-full px-3 text-[13px] font-semibold ${statusClass[report.status]}`}
              >
                {reportStatusLabel(report.status)}
              </span>
            </div>

            {report.status === 'espera' ? (
              <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[#FAEAD6] bg-[#FFF8EE] px-4 py-3">
                <p className="m-0 text-sm text-[#142744]">
                  Espera a que el analista de la sesión lo suelte.
                </p>
                <Button type="button" onClick={() => authorizeReport(report.id)}>
                  Autorizar
                </Button>
              </div>
            ) : (
              <p className="m-0 rounded-xl border border-[#D5DBE4] bg-[#F5F7F9] px-4 py-3 text-sm text-[#142744]">
                {report.status === 'programado'
                  ? `Sale el ${report.sentAt}. No se vuelve a mandar.`
                  : report.status === 'fallido'
                    ? 'El envío falló. Desde la lista se puede reintentar.'
                    : 'Ya se envió. No se vuelve a mandar.'}
              </p>
            )}

            <section className="flex flex-col gap-3" aria-labelledby="hallazgos">
              <h2
                id="hallazgos"
                className="m-0 font-[Montserrat,Arial,sans-serif] text-base leading-6 font-semibold"
              >
                Hallazgos
              </h2>
              <ul className="m-0 flex list-none flex-col gap-3 p-0">
                {report.findings.map((finding) => (
                  <li
                    key={finding.title}
                    className="flex flex-col gap-1 rounded-2xl border border-[#D5DBE4] bg-white p-4"
                  >
                    <p className="m-0 font-semibold text-[#142744]">{finding.title}</p>
                    <p className="m-0 text-sm leading-5 text-[#434E5F]">{finding.detail}</p>
                    <p className="m-0 text-[13px] text-[#596679]">
                      {finding.source} · {finding.date}
                    </p>
                    <a
                      href={finding.link}
                      className="w-fit text-[13px] font-semibold text-[#26468A] underline decoration-[#B4BECE] underline-offset-3"
                    >
                      {finding.link}
                    </a>
                  </li>
                ))}
              </ul>
            </section>
          </>
        )}
      </main>
    </ProposalShell>
  )
}
