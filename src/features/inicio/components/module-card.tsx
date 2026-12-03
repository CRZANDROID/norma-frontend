import { Link } from 'react-router-dom'
import type { HomeModule } from '@/features/inicio/data/example'
import { MenuIcon } from '@/features/shell'

type ModuleCardProps = {
  module: HomeModule
}

const cardClass =
  'relative flex min-h-[220px] cursor-pointer flex-col gap-3 rounded-2xl border border-white/50 bg-white p-6 text-left font-[Inter,Helvetica_Neue,Arial,sans-serif] text-[#142744] no-underline transition-[transform,box-shadow] duration-150 hover:-translate-y-[3px] hover:shadow-[0_18px_40px_rgba(13,26,48,0.4)] focus-visible:outline-none focus-visible:shadow-[0_0_0_2px_#fff,0_0_0_4px_#709AEE] motion-reduce:transition-none motion-reduce:hover:translate-y-0'

export function ModuleCard({ module }: ModuleCardProps) {
  const body = (
    <>
      <span className="flex size-14 items-center justify-center rounded-xl bg-[#F7E6FD] text-[#6B2A80]">
        <MenuIcon name={module.icon} size={26} strokeWidth={1.75} />
      </span>
      <span className="absolute top-6 right-6 text-[#883FA0]" aria-hidden>
        <MenuIcon name="chev" size={20} strokeWidth={2} />
      </span>
      <span className="mt-2 font-[Montserrat,Arial,sans-serif] text-xl leading-7 font-bold">
        {module.title}
      </span>
      <span className="max-w-[19rem] text-sm leading-[22px] text-[#434E5F]">
        {module.description}
      </span>
    </>
  )

  if (module.to) {
    return (
      <Link to={module.to} className={cardClass}>
        {body}
      </Link>
    )
  }

  return (
    <button type="button" className={cardClass}>
      {body}
    </button>
  )
}
