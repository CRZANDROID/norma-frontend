import { useState, type ReactNode } from 'react'
import { Link } from 'react-router-dom'
import {
  ProposalMenu,
  type ShellSession,
} from '@/features/shell/proposal-menu'
import { cn } from '@/shared/lib/utils'

type ProposalShellProps = {
  session: ShellSession
  onLogout: () => void
  crumb?: string
  children: ReactNode
}

export function ProposalShell({
  session,
  onLogout,
  crumb,
  children,
}: ProposalShellProps) {
  const [collapsed, setCollapsed] = useState(false)

  return (
    <div
      className={cn(
        'grid min-h-screen grid-cols-1 bg-[#0D1A30] min-[900px]:grid-cols-[248px_minmax(0,1fr)]',
        collapsed && 'min-[900px]:grid-cols-[76px_minmax(0,1fr)]',
      )}
    >
      <a
        href="#vista"
        className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-50 focus:rounded-lg focus:bg-white focus:px-3 focus:py-2 focus:text-[#142744]"
      >
        Saltar al contenido
      </a>
      <ProposalMenu
        session={session}
        collapsed={collapsed}
        onToggle={() => setCollapsed((value) => !value)}
        onLogout={onLogout}
      />
      <div className="flex min-h-screen min-w-0 flex-col bg-white text-[#142744]">
        {crumb ? (
          <header className="sticky top-0 z-20 flex min-h-16 flex-wrap items-center gap-3 bg-[#142744] px-8 py-3 text-white">
            <Link
              to="/inicio"
              className="inline-flex h-8 items-center rounded-lg border border-white/30 px-3 font-[Inter,Helvetica_Neue,Arial,sans-serif] text-[13px] font-semibold text-white no-underline hover:bg-white/10 focus-visible:outline-none focus-visible:shadow-[0_0_0_2px_#142744,0_0_0_4px_#9EBDF8]"
            >
              Inicio
            </Link>
            <nav aria-label="Ruta" className="text-sm font-semibold">
              {crumb}
            </nav>
            {session.clock ? (
              <span className="ml-auto font-[JetBrains_Mono,Menlo,Consolas,monospace] text-[13px] font-medium text-[#C8DBFF]">
                {session.clock}
              </span>
            ) : null}
          </header>
        ) : null}
        {children}
      </div>
    </div>
  )
}
