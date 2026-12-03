import { Link, NavLink } from 'react-router-dom'
import mark from '@/features/shell/assets/norma-mark.svg'
import wordmark from '@/features/shell/assets/norma-wordmark.svg'
import { accountMenu, primaryMenu } from '@/features/shell/menu'
import { MenuIcon } from '@/features/shell/menu-icon'
import { cn } from '@/shared/lib/utils'

export type ShellSession = {
  name: string
  role: string
  initials: string
  clock?: string
}

type ProposalMenuProps = {
  session: ShellSession
  collapsed: boolean
  onToggle: () => void
  onLogout: () => void
}

const itemClass =
  'flex h-11 w-full cursor-pointer items-center gap-3 rounded-lg border-0 bg-transparent px-3 text-left font-[Inter,Helvetica_Neue,Arial,sans-serif] text-sm leading-5 font-medium text-[#D5DBE4] hover:bg-[#1C3357] focus-visible:outline-none focus-visible:shadow-[0_0_0_2px_#142744,0_0_0_4px_#709AEE] max-[900px]:w-auto'

export function ProposalMenu({
  session,
  collapsed,
  onToggle,
  onLogout,
}: ProposalMenuProps) {
  const hideLabel = collapsed ? 'min-[900px]:sr-only' : undefined

  return (
    <aside
      className="relative flex flex-col gap-5 bg-[linear-gradient(185deg,#142744_0%,#25205A_58%,#3D0A4C_100%)] px-3.5 pt-6 pb-4 text-[#D5DBE4] max-[900px]:h-auto min-[900px]:sticky min-[900px]:top-0 min-[900px]:h-screen"
      aria-label="Menú principal"
    >
      <button
        type="button"
        className="absolute top-[76px] -right-4 z-[6] hidden size-8 cursor-pointer items-center justify-center rounded-full border-2 border-white bg-[#6B2A80] text-white shadow-[0_1px_3px_rgba(20,39,68,0.25)] hover:bg-[#531A65] focus-visible:outline-none focus-visible:shadow-[0_0_0_2px_#142744,0_0_0_4px_#709AEE] min-[900px]:flex"
        aria-label={collapsed ? 'Expandir menú' : 'Contraer menú'}
        aria-expanded={!collapsed}
        onClick={onToggle}
      >
        <MenuIcon
          name={collapsed ? 'chev' : 'chevl'}
          size={16}
          strokeWidth={2.25}
        />
      </button>

      <Link
        to="/inicio"
        className="block w-fit border-0 bg-transparent px-2 py-1.5 focus-visible:outline-none focus-visible:shadow-[0_0_0_2px_#142744,0_0_0_4px_#709AEE]"
        aria-label="Norma, ir al inicio"
      >
        <img
          src={wordmark}
          alt=""
          className={cn(
            'block h-auto w-[148px]',
            collapsed && 'min-[900px]:hidden',
          )}
        />
        <img
          src={mark}
          alt=""
          className={cn(
            'hidden h-auto w-9',
            collapsed && 'min-[900px]:block',
          )}
        />
      </Link>

      <nav className="flex flex-col gap-1 max-[900px]:flex-row max-[900px]:flex-wrap" aria-label="Módulos">
        {primaryMenu.map((item) =>
          item.to ? (
            <NavLink
              key={item.id}
              to={item.to}
              title={item.label}
              className={({ isActive }) =>
                cn(itemClass, isActive && 'bg-[#1C3357] font-semibold text-white')
              }
            >
              {({ isActive }) => (
                <>
                  <MenuIcon
                    name={item.icon}
                    size={20}
                    strokeWidth={1.75}
                    className={cn(
                      'shrink-0',
                      isActive ? 'text-[#FF9CC0]' : 'text-[#B4BECE]',
                    )}
                  />
                  <span className={hideLabel}>{item.label}</span>
                </>
              )}
            </NavLink>
          ) : (
            <button key={item.id} type="button" className={itemClass} title={item.label}>
              <MenuIcon
                name={item.icon}
                size={20}
                strokeWidth={1.75}
                className="shrink-0 text-[#B4BECE]"
              />
              <span className={hideLabel}>{item.label}</span>
            </button>
          ),
        )}
      </nav>

      <div className="min-[900px]:flex-1" />

      <div className="flex flex-col gap-2">
        <div
          className={cn(
            'flex items-center gap-3 rounded-xl bg-white/8 p-3',
            collapsed &&
              'min-[900px]:flex-col min-[900px]:items-center min-[900px]:gap-1 min-[900px]:p-1',
          )}
        >
          <span
            className="flex size-9 shrink-0 items-center justify-center rounded-full bg-[linear-gradient(45deg,#395EAD,#883FA0_50%,#D34784)] font-[Inter,Helvetica_Neue,Arial,sans-serif] text-[13px] leading-5 font-semibold text-white"
            aria-hidden
          >
            {session.initials}
          </span>
          <span className={cn('flex min-w-0 flex-1 flex-col', hideLabel)}>
            <strong className="font-[Inter,Helvetica_Neue,Arial,sans-serif] text-[13px] leading-[18px] font-semibold text-white">
              {session.name}
            </strong>
            <small className="text-xs leading-4 text-[#B4BECE]">
              {session.role}
            </small>
          </span>
          <button
            type="button"
            className={cn(
              'ml-auto flex size-10 shrink-0 cursor-pointer items-center justify-center rounded-full border-0 bg-transparent text-[#D5DBE4] hover:bg-white/12 hover:text-white focus-visible:outline-none focus-visible:shadow-[0_0_0_2px_#142744,0_0_0_4px_#709AEE]',
              collapsed && 'min-[900px]:ml-0 min-[900px]:size-9',
            )}
            aria-label="Cerrar sesión"
            title="Cerrar sesión"
            onClick={onLogout}
          >
            <MenuIcon name="logout" size={20} strokeWidth={1.75} />
          </button>
        </div>

        <nav
          className="flex flex-col gap-1 border-t border-white/12 pt-4 max-[900px]:flex-row max-[900px]:flex-wrap"
          aria-label="Cuenta"
        >
          {accountMenu.map((item) =>
            item.to ? (
              <NavLink
                key={item.id}
                to={item.to}
                title={item.label}
                className={({ isActive }) =>
                  cn(itemClass, isActive && 'bg-[#1C3357] font-semibold text-white')
                }
              >
                {({ isActive }) => (
                  <>
                    <MenuIcon
                      name={item.icon}
                      size={20}
                      strokeWidth={1.75}
                      className={cn(
                        'shrink-0',
                        isActive ? 'text-[#FF9CC0]' : 'text-[#B4BECE]',
                      )}
                    />
                    <span className={hideLabel}>{item.label}</span>
                  </>
                )}
              </NavLink>
            ) : (
              <button key={item.id} type="button" className={itemClass} title={item.label}>
                <MenuIcon
                  name={item.icon}
                  size={20}
                  strokeWidth={1.75}
                  className="shrink-0 text-[#B4BECE]"
                />
                <span className={hideLabel}>{item.label}</span>
              </button>
            ),
          )}
        </nav>
      </div>
    </aside>
  )
}
