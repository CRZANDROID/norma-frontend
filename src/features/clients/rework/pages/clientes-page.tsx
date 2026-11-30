import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { ClientGuide } from '@/features/clients/rework/components/client-guide'
import { ClientTable } from '@/features/clients/rework/components/client-table'
import { useExampleClients } from '@/features/clients/rework/data/example-clients'
import { exampleSession } from '@/features/inicio'
import { MenuIcon, ProposalShell } from '@/features/shell'
import { useAuthStore } from '@/store/auth-store'

export function ClientesPage() {
  const navigate = useNavigate()
  const clear = useAuthStore((state) => state.clear)
  const clients = useExampleClients()
  const [query, setQuery] = useState('')
  const [guide, setGuide] = useState(true)
  const needle = query.trim().toLowerCase()
  const visible = clients.filter((client) => {
    if (!needle) return true
    const contacts = client.contacts.map((contact) => contact.name).join(' ')
    return `${client.name} ${client.giro} ${contacts}`.toLowerCase().includes(needle)
  })

  function salir() {
    clear()
    navigate('/login', { replace: true })
  }

  return (
    <ProposalShell session={exampleSession} onLogout={salir} crumb="Clientes">
      <main
        id="vista"
        tabIndex={-1}
        className="mx-auto flex w-full max-w-[1480px] flex-col gap-8 px-4 py-8 sm:px-8"
      >
        {guide ? <ClientGuide onDismiss={() => setGuide(false)} /> : null}
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="max-w-xl">
            <h1 className="m-0 font-[Montserrat,Arial,sans-serif] text-[30px] leading-[38px] font-bold tracking-[-0.01em]">
              Clientes
            </h1>
            <p className="mt-1 text-[#434E5F]">
              Las empresas que atiende la consultora, quiénes reciben sus reportes
              y cuántas fuentes tiene ligadas cada una.
            </p>
          </div>
          <Link
            to="/clientes/nuevo"
            className="inline-flex h-10 items-center gap-2 rounded-lg bg-[#26468A] px-4 text-sm font-semibold text-white no-underline hover:bg-[#18336D]"
          >
            <MenuIcon name="plus" size={18} strokeWidth={1.75} />
            Nuevo cliente
          </Link>
        </div>
        <ClientTable
          clients={visible}
          total={clients.length}
          query={query}
          onQuery={setQuery}
        />
      </main>
    </ProposalShell>
  )
}
