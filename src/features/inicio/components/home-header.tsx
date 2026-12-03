import type { ExampleSession } from '@/features/inicio/data/example'
import { MenuIcon } from '@/features/shell'
import { BrowserClock } from '@/features/shell/browser-clock'

type HomeHeaderProps = {
  session: ExampleSession
  onLogout: () => void
}

export function HomeHeader({ session, onLogout }: HomeHeaderProps) {
  return (
    <div className="flex flex-wrap items-center justify-end gap-4">
      <p className="font-[JetBrains_Mono,Menlo,Consolas,monospace] text-[13px] leading-5 font-medium text-[#C8DBFF] tabular-nums">
        <BrowserClock />
      </p>
      <div className="flex items-center gap-2.5 rounded-full border border-white/20 p-1.5">
        <span
          className="flex size-9 items-center justify-center rounded-full bg-[linear-gradient(45deg,#395EAD,#883FA0_50%,#D34784)] font-[Inter,Helvetica_Neue,Arial,sans-serif] text-[13px] leading-5 font-semibold text-white"
          aria-hidden
        >
          {session.initials}
        </span>
        <button
          type="button"
          className="flex size-10 cursor-pointer items-center justify-center rounded-full border-0 bg-transparent text-[#D5DBE4] hover:bg-white/12 hover:text-white focus-visible:outline-none focus-visible:shadow-[0_0_0_2px_#0D1A30,0_0_0_4px_#709AEE]"
          aria-label="Cerrar sesión"
          title="Cerrar sesión"
          onClick={onLogout}
        >
          <MenuIcon name="logout" size={20} strokeWidth={1.75} />
        </button>
      </div>
    </div>
  )
}
