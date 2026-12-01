import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ClientTraceDrawer } from '@/features/clients/rework/components/client-trace'
import {
  exampleClientLogs,
  type ExampleClient,
} from '@/features/clients/rework/data/example-clients'
import { MenuIcon } from '@/features/shell'

type ClientTableProps = {
  clients: ExampleClient[]
  total: number
  query: string
  onQuery: (value: string) => void
}

const inputClass =
  'h-10 w-full rounded-lg border border-[#738095] bg-white pr-3 pl-10 text-sm text-[#142744] outline-none placeholder:text-[#738095] focus:border-[#395EAD] focus:shadow-[0_0_0_3px_#C8DBFF]'

export function ClientTable({
  clients,
  total,
  query,
  onQuery,
}: ClientTableProps) {
  const [traceKey, setTraceKey] = useState<string | null>(null)
  const traced = clients.find((client) => client.key === traceKey)

  return (
    <section
      aria-label="Catálogo de clientes"
      className="overflow-hidden rounded-2xl border border-[#D5DBE4] bg-white"
    >
      <div className="border-b border-[#D5DBE4] px-5 py-4">
        <div className="relative max-w-[420px]">
          <span className="pointer-events-none absolute top-2.5 left-3 text-[#596679]">
            <MenuIcon name="search" size={18} strokeWidth={1.75} />
          </span>
          <label htmlFor="buscar-clientes" className="sr-only">
            Buscar clientes
          </label>
          <input
            id="buscar-clientes"
            className={inputClass}
            value={query}
            placeholder="Buscar por cliente, giro o contacto"
            onChange={(event) => onQuery(event.target.value)}
          />
        </div>
      </div>
      <div className="overflow-auto">
        <table className="w-full min-w-[980px] border-separate border-spacing-0 text-sm">
          <caption className="sr-only">Clientes</caption>
          <thead>
            <tr className="bg-[#F5F7F9] text-left text-xs font-semibold tracking-[0.08em] text-[#596679] uppercase">
              <th className="sticky left-0 z-[1] h-11 w-12 bg-[#F5F7F9] px-3 text-center">
                #
              </th>
              <th className="sticky left-12 z-[1] h-11 bg-[#F5F7F9] px-3">
                Cliente
              </th>
              <th className="h-11 px-3">Razón social y RFC</th>
              <th className="h-11 px-3">Giro</th>
              <th className="h-11 px-3">Contacto principal</th>
              <th className="h-11 px-3">Tareas</th>
              <th className="h-11 px-3 text-center">Opciones</th>
            </tr>
          </thead>
          <tbody>
            {clients.length ? (
              clients.map((client, index) => {
                const contact = client.contacts[client.principal] ?? client.contacts[0]
                return (
                  <tr key={client.key} className="hover:bg-[#F2F7FF]">
                    <td className="sticky left-0 border-b border-[#EAEDF2] bg-white px-3 py-3 text-center font-[JetBrains_Mono,Menlo,Consolas,monospace] text-xs text-[#596679]">
                      {index + 1}
                    </td>
                    <td className="sticky left-12 border-b border-[#EAEDF2] bg-white px-3 py-3">
                      <Link
                        to={`/clientes/${client.key}`}
                        className="font-semibold text-[#142744] underline decoration-[#B4BECE] underline-offset-3 hover:text-[#26468A]"
                      >
                        {client.name}
                      </Link>
                    </td>
                    <td className="border-b border-[#EAEDF2] px-3 py-3">
                      <span className="block max-w-[280px] truncate">
                        {client.legalName || 'Sin datos fiscales'}
                      </span>
                      <span className="font-[JetBrains_Mono,Menlo,Consolas,monospace] text-[13px] text-[#596679]">
                        {client.rfc || '—'}
                      </span>
                    </td>
                    <td className="max-w-[240px] truncate border-b border-[#EAEDF2] px-3 py-3">
                      {client.giro || '—'}
                    </td>
                    <td className="border-b border-[#EAEDF2] px-3 py-3">
                      {contact?.name ? (
                        <>
                          <span className="block truncate">
                            {contact.name}
                            {contact.role ? (
                              <span className="text-[#596679]"> · {contact.role}</span>
                            ) : null}
                          </span>
                          <span className="text-[13px] text-[#596679]">
                            {client.contacts.length}{' '}
                            {client.contacts.length === 1
                              ? 'contacto'
                              : 'contactos en total'}
                          </span>
                        </>
                      ) : (
                        <span className="text-[#596679]">Sin contactos</span>
                      )}
                    </td>
                    <td className="max-w-[160px] border-b border-[#EAEDF2] px-3 py-3 text-[#142744]">
                      {client.tasks.length === 0 ? (
                        <span className="text-[#596679]">Sin tareas</span>
                      ) : (
                        <>
                          <span className="block">
                            {client.tasks.length === 1
                              ? '1 tarea'
                              : `${client.tasks.length} tareas`}
                          </span>
                          {client.key === 'coca' ? (
                            <Link
                              to="/clientes/coca/tarea"
                              className="block truncate text-[13px] text-[#395EAD] no-underline hover:underline"
                            >
                              {client.tasks[0]}
                            </Link>
                          ) : (
                            <span className="block truncate text-[13px] text-[#596679]">
                              {client.tasks[0]}
                            </span>
                          )}
                        </>
                      )}
                    </td>
                    <td className="border-b border-[#EAEDF2] px-3 py-3 text-center">
                      <span className="inline-flex justify-center gap-0.5">
                        <Link
                          to={`/clientes/${client.key}`}
                          className="inline-flex size-9 items-center justify-center rounded-lg text-[#26468A] hover:bg-[#E3EDFF]"
                          aria-label={`Abrir la ficha de ${client.name}`}
                          title="Abrir ficha"
                        >
                          <MenuIcon name="edit" size={18} strokeWidth={1.75} />
                        </Link>
                        <button
                          type="button"
                          className="inline-flex size-9 cursor-pointer items-center justify-center rounded-lg border-0 bg-transparent text-[#434E5F] hover:bg-[#E3EDFF] hover:text-[#18336D]"
                          aria-label={`Ver trazabilidad de ${client.name}`}
                          title="Ver trazabilidad"
                          onClick={() => setTraceKey(client.key)}
                        >
                          <MenuIcon name="hist" size={18} strokeWidth={1.75} />
                        </button>
                      </span>
                    </td>
                  </tr>
                )
              })
            ) : (
              <tr>
                <td colSpan={7} className="px-8 py-8 text-center">
                  <p className="m-0 font-semibold">No hay clientes con esa búsqueda.</p>
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
      <div className="border-t border-[#D5DBE4] bg-[#F5F7F9] px-5 py-3 text-[13px] text-[#596679]">
        Mostrando {clients.length} de {total} clientes
      </div>
      {traced ? (
        <ClientTraceDrawer
          name={traced.name}
          entries={exampleClientLogs[traced.key] ?? []}
          onClose={() => setTraceKey(null)}
        />
      ) : null}
    </section>
  )
}
