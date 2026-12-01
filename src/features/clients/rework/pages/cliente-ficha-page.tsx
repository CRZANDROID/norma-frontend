import { Link, useNavigate, useParams } from 'react-router-dom'
import { ClientFichaForm } from '@/features/clients/rework/components/client-ficha-form'
import { useExampleClients } from '@/features/clients/rework/data/example-clients'
import { exampleSession } from '@/features/inicio'
import { ProposalShell } from '@/features/shell'
import { useAuthStore } from '@/store/auth-store'

export function ClienteFichaPage() {
  const { clienteId } = useParams()
  const navigate = useNavigate()
  const clear = useAuthStore((state) => state.clear)
  const clients = useExampleClients()
  const creating = !clienteId || clienteId === 'nuevo'
  const client = creating
    ? null
    : (clients.find((item) => item.key === clienteId) ?? null)

  function salir() {
    clear()
    navigate('/login', { replace: true })
  }

  return (
    <ProposalShell session={exampleSession} onLogout={salir} crumb="Clientes">
      <main
        id="vista"
        tabIndex={-1}
        className="mx-auto flex w-full max-w-[980px] flex-col gap-6 px-4 py-8 sm:px-8"
      >
        {!creating && !client ? (
          <div className="rounded-2xl border border-dashed border-[#B4BECE] px-6 py-10 text-center">
            <p className="m-0 font-semibold">Ese cliente no está en el ejemplo.</p>
            <Link
              to="/clientes"
              className="mt-3 inline-flex text-sm font-semibold text-[#26468A]"
            >
              Volver a la lista
            </Link>
          </div>
        ) : (
          <>
            {client?.key === 'coca' ? (
              <Link
                to="/clientes/coca/tarea"
                className="text-sm font-semibold text-[#395EAD] no-underline hover:underline"
              >
                Tarea · etiquetado
              </Link>
            ) : null}
            <ClientFichaForm key={client?.key ?? 'nuevo'} client={client} />
          </>
        )}
      </main>
    </ProposalShell>
  )
}
