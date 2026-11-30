import { useState, type ReactNode } from 'react'
import {
  ProposalMenu,
  type ShellSession,
} from '@/features/shell/proposal-menu'
import { cn } from '@/shared/lib/utils'

type ProposalShellProps = {
  session: ShellSession
  onLogout: () => void
  children: ReactNode
}

export function ProposalShell({
  session,
  onLogout,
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
      <div className="min-w-0">{children}</div>
    </div>
  )
}
