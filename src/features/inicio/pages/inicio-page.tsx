import { useNavigate } from 'react-router-dom'
import { exampleSession, homeModules } from '@/features/inicio/data/example'
import { InicioView } from '@/features/inicio/components/inicio-view'
import { proposalWordmark } from '@/features/shell'
import { useAuthStore } from '@/store/auth-store'

export function InicioPage() {
  const navigate = useNavigate()
  const clear = useAuthStore((state) => state.clear)

  function salir() {
    clear()
    navigate('/login', { replace: true })
  }

  return (
    <main id="vista" tabIndex={-1}>
      <InicioView
        session={exampleSession}
        modules={homeModules}
        logoSrc={proposalWordmark}
        onLogout={salir}
      />
    </main>
  )
}
