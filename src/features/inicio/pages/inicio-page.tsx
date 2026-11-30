import { useNavigate } from 'react-router-dom'
import { exampleSession } from '@/features/inicio/data/example'
import { InicioView } from '@/features/inicio/components/inicio-view'
import { ProposalShell, proposalWordmark } from '@/features/shell'
import { useAuthStore } from '@/store/auth-store'

export function InicioPage() {
  const navigate = useNavigate()
  const clear = useAuthStore((state) => state.clear)

  function salir() {
    clear()
    navigate('/login', { replace: true })
  }

  return (
    <ProposalShell session={exampleSession} onLogout={salir}>
      <main id="vista" tabIndex={-1}>
        <InicioView session={exampleSession} logoSrc={proposalWordmark} />
      </main>
    </ProposalShell>
  )
}
