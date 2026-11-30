import type { ExampleSession, HomeModule } from '@/features/inicio/data/example'
import { ModuleCard } from '@/features/inicio/components/module-card'

type InicioViewProps = {
  session: ExampleSession
  modules: HomeModule[]
  logoSrc: string
}

export function InicioView({ session, modules, logoSrc }: InicioViewProps) {
  return (
    <div className="min-h-screen bg-[linear-gradient(160deg,#0D1A30_0%,#142744_36%,#3A2A73_76%,#6B2A80_100%)] text-white">
      <div className="mx-auto flex w-full max-w-[1180px] flex-col px-[clamp(16px,4vw,48px)] pt-6 pb-16">
        <p className="self-end font-[JetBrains_Mono,Menlo,Consolas,monospace] text-[13px] leading-5 font-medium text-[#C8DBFF] tabular-nums">
          <time>{session.clock}</time>
        </p>
        <div className="mt-8 mb-10 flex flex-col items-center gap-3 text-center">
          <img src={logoSrc} alt="Norma" className="h-auto w-[220px]" />
          <h1 className="m-0 font-[Montserrat,Arial,sans-serif] text-2xl leading-8 font-semibold text-white">
            Hola, {session.givenName}
          </h1>
          <p className="font-[Inter,Helvetica_Neue,Arial,sans-serif] text-sm leading-[22px] text-[#D5DBE4]">
            Selecciona un módulo para comenzar.
          </p>
        </div>
        <div className="grid grid-cols-[repeat(auto-fit,minmax(250px,1fr))] gap-6">
          {modules.map((module) => (
            <ModuleCard key={module.id} module={module} />
          ))}
        </div>
      </div>
    </div>
  )
}
