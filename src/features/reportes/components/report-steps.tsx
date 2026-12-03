import type { ReportStatus } from '@/features/reportes/data/example-reports'
import { MenuIcon } from '@/features/shell'

const done = 'bg-[#E0F2E7] text-[#005F38]'
const current = 'bg-[#FAEAD6] text-[#704300]'
const failed = 'bg-[#FFE3DF] text-[#950911]'
const pending = 'bg-[#EAEDF2] text-[#596679]'

export function ReportSteps({ status }: { status: ReportStatus }) {
  const last =
    status === 'programado'
      ? 'Autorizado · envío programado'
      : status === 'fallido'
        ? 'Autorizado · envío fallido'
        : 'Autorizado y enviado'
  const steps = ['Generado', 'En revisión', last]
  const here = status === 'espera' ? 1 : 2

  return (
    <ol aria-label="Estado del reporte" className="m-0 flex list-none flex-wrap items-center gap-2 p-0">
      {steps.map((label, index) => {
        const tone =
          index === 2 && status === 'fallido'
            ? failed
            : index < here || here === 2
              ? done
              : index === here
                ? current
                : pending
        return (
          <li key={label} className="flex items-center gap-2">
            <span
              className={`inline-flex h-7 items-center rounded-full px-3 text-[13px] font-semibold ${tone}`}
              aria-current={index === here ? 'step' : undefined}
            >
              {label}
            </span>
            {index < 2 ? (
              <MenuIcon name="chev" size={16} strokeWidth={1.75} className="text-[#919FB4]" />
            ) : null}
          </li>
        )
      })}
    </ol>
  )
}
