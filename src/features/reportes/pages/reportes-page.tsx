import { useNavigate } from 'react-router-dom'
import { ReportTable } from '@/features/reportes/components/report-table'
import { useExampleReports } from '@/features/reportes/data/example-reports'
import { exampleSession } from '@/features/inicio'
import { ProposalShell } from '@/features/shell'
import { useAuthStore } from '@/store/auth-store'

export function ReportesPage() {
  const navigate = useNavigate()
  const clear = useAuthStore((state) => state.clear)
  const reports = useExampleReports()

  function salir() {
    clear()
    navigate('/login', { replace: true })
  }

  return (
    <ProposalShell session={exampleSession} onLogout={salir} crumb="Reportes">
      <main
        id="vista"
        tabIndex={-1}
        className="mx-auto flex w-full max-w-[1480px] flex-col gap-8 px-4 py-8 sm:px-8"
      >
        <div className="max-w-xl">
          <h1 className="m-0 font-[Montserrat,Arial,sans-serif] text-[30px] leading-[38px] font-bold tracking-[-0.01em]">
            Reportes
          </h1>
          <p className="mt-1 text-[#434E5F]">
            Lo que arman las tareas. Si espera autorización, aquí se suelta. Si
            ya se envió, solo se consulta.
          </p>
        </div>
        <ReportTable reports={reports} />
      </main>
    </ProposalShell>
  )
}
