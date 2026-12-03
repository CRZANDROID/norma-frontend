import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { SourceGuide } from '@/features/fuentes/components/source-guide'
import { SourceNewForm } from '@/features/fuentes/components/source-new-form'
import { SourceTable } from '@/features/fuentes/components/source-table'
import { exampleSession } from '@/features/inicio'
import { MenuIcon, ProposalShell } from '@/features/shell'
import { useAuthStore } from '@/store/auth-store'

export function FuentesPage() {
  const navigate = useNavigate()
  const clear = useAuthStore((state) => state.clear)
  const [guide, setGuide] = useState(true)
  const [creating, setCreating] = useState(false)

  function salir() {
    clear()
    navigate('/login', { replace: true })
  }

  return (
    <ProposalShell session={exampleSession} onLogout={salir} crumb="Fuentes">
      <main
        id="vista"
        tabIndex={-1}
        className="mx-auto flex w-full max-w-[1480px] flex-col gap-8 px-4 py-8 sm:px-8"
      >
        {guide ? <SourceGuide onDismiss={() => setGuide(false)} /> : null}
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="max-w-xl">
            <h1 className="m-0 font-[Montserrat,Arial,sans-serif] text-[30px] leading-[38px] font-bold tracking-[-0.01em]">
              Fuentes
            </h1>
            <p className="mt-1 text-[#434E5F]">
              Catálogo de dónde se lee. Web, PDF y Word sí. YouTube, redes, video y
              audio aparecen y todavía no se leen.
            </p>
          </div>
          {creating ? null : (
            <button
              type="button"
              className="inline-flex h-10 cursor-pointer items-center gap-2 rounded-lg border-0 bg-[#26468A] px-4 text-sm font-semibold text-white hover:bg-[#18336D]"
              onClick={() => setCreating(true)}
            >
              <MenuIcon name="plus" size={18} strokeWidth={1.75} />
              Nueva fuente
            </button>
          )}
        </div>
        {creating ? <SourceNewForm onClose={() => setCreating(false)} /> : null}
        <SourceTable />
      </main>
    </ProposalShell>
  )
}
