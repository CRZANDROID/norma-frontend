import { useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { ReportChat } from '@/features/reportes/components/report-chat'
import { ReportLetter } from '@/features/reportes/components/report-letter'
import { ReportFindings } from '@/features/reportes/components/report-findings'
import { ReportOrigin } from '@/features/reportes/components/report-origin'
import { ReportTraceDrawer } from '@/features/reportes/components/report-trace'
import { ReportReviewGuide } from '@/features/reportes/components/report-review-guide'
import { ReportSteps } from '@/features/reportes/components/report-steps'
import {
  authorizeReport,
  reportStatusLabel,
  useExampleReports,
} from '@/features/reportes/data/example-reports'
import { exampleSession } from '@/features/inicio'
import { ProposalShell } from '@/features/shell'
import { Button } from '@/shared/ui/button'
import { Modal } from '@/shared/ui/modal'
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
  const [guide, setGuide] = useState(true)
  const [preview, setPreview] = useState(false)
  const [download, setDownload] = useState(false)
  const [trace, setTrace] = useState(false)
  const [confirmSend, setConfirmSend] = useState(false)

  function salir() {
    clear()
    navigate('/login', { replace: true })
  }

  const included = report?.findings.filter((finding) => finding.included) ?? []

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
            {guide ? <ReportReviewGuide onDismiss={() => setGuide(false)} /> : null}
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <p className="m-0 text-[13px] text-[#596679]">
                  {report.client} · {report.task}
                </p>
                <h1 className="m-0 font-[Montserrat,Arial,sans-serif] text-[30px] leading-[38px] font-bold">
                  {report.title}
                </h1>
                <p className="mt-1 text-sm text-[#434E5F]">
                  Periodo {report.period} · {included.length}{' '}
                  {included.length === 1 ? 'hallazgo entra' : 'hallazgos entran'} al reporte
                </p>
              </div>
              <div className="flex flex-wrap gap-2">
                <Button type="button" variant="outline" onClick={() => setPreview(true)}>
                  Previsualizar PDF
                </Button>
                <Button type="button" variant="outline" onClick={() => setDownload(true)}>
                  Descargar
                </Button>
                {report.status === 'espera' ? (
                  <Button type="button" onClick={() => setConfirmSend(true)}>
                    Autorizar y enviar
                  </Button>
                ) : null}
              </div>
            </div>
            <div className="flex flex-wrap items-center justify-between gap-3">
              <ReportSteps status={report.status} />
              <span
                className={`inline-flex h-7 items-center rounded-full px-3 text-[13px] font-semibold ${statusClass[report.status]}`}
              >
                {reportStatusLabel(report.status)}
              </span>
            </div>
            {report.status === 'espera' ? null : (
              <p className="m-0 rounded-xl border border-[#D5DBE4] bg-[#F5F7F9] px-4 py-3 text-sm text-[#142744]">
                {report.status === 'programado'
                  ? `Autorizado. Sale el ${report.sentAt}. Solo se consulta.`
                  : report.status === 'fallido'
                    ? 'Autorizado, pero el envío falló. Solo se consulta.'
                    : 'Enviado. Solo se consulta. No se vuelve a mandar.'}
              </p>
            )}
            <ReportOrigin report={report} onTrace={() => setTrace(true)} />
            <div className="grid items-start gap-6 min-[1100px]:grid-cols-[minmax(0,1fr)_360px]">
              <ReportFindings report={report} />
              <div className="min-[1100px]:sticky min-[1100px]:top-20">
                <ReportChat reportTitle={report.title} />
              </div>
            </div>
            <Modal
              open={preview}
              title="Vista previa del PDF"
              description="Simulación. No es un archivo."
              className="max-h-[min(92vh,980px)] w-[min(96vw,960px)] overflow-y-auto"
              onOpenChange={(open) => {
                if (!open) setPreview(false)
              }}
            >
              <ReportLetter report={report} />
            </Modal>
            {trace ? (
              <ReportTraceDrawer
                title={report.title}
                entries={report.trace}
                onClose={() => setTrace(false)}
              />
            ) : null}
            <Modal
              open={confirmSend}
              title="Autorizar y enviar"
              description="Se enviará y no se puede revertir."
              onOpenChange={(open) => {
                if (!open) setConfirmSend(false)
              }}
            >
              <div className="flex justify-end gap-2">
                <Button type="button" variant="outline" onClick={() => setConfirmSend(false)}>
                  Cancelar
                </Button>
                <Button
                  type="button"
                  onClick={() => {
                    authorizeReport(report.id)
                    setConfirmSend(false)
                  }}
                >
                  Confirmar
                </Button>
              </div>
            </Modal>
            <Modal
              open={download}
              title="Descargar"
              onOpenChange={(open) => {
                if (!open) setDownload(false)
              }}
            >
              <p className="m-0 text-sm text-[#434E5F]">Este ejemplo no trae un archivo.</p>
            </Modal>
          </>
        )}
      </main>
    </ProposalShell>
  )
}
