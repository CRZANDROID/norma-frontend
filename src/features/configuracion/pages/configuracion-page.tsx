import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import {
  ConfigNotices,
  type NoticeDraft,
} from '@/features/configuracion/components/config-notices'
import {
  ConfigProfile,
  type ProfileDraft,
} from '@/features/configuracion/components/config-profile'
import { ConfigSignature } from '@/features/configuracion/components/config-signature'
import { exampleSession } from '@/features/inicio'
import { ProposalShell } from '@/features/shell'
import { useAuthStore } from '@/store/auth-store'

const initialProfile: ProfileDraft = {
  grado: '',
  cargo: 'Especialista en Regulación Sanitaria',
  cedula: '',
  mail: 'alejandra.mota@norma.local',
  tel: '+52 55 1234 5678',
  photo: '',
}

const initialNotices: NoticeDraft = {
  crit: true,
  fin: true,
  env: true,
  dia: false,
}

export function ConfiguracionPage() {
  const navigate = useNavigate()
  const clear = useAuthStore((state) => state.clear)
  const [profile, setProfile] = useState(initialProfile)
  const [signature, setSignature] = useState('')
  const [notices, setNotices] = useState(initialNotices)
  const [note, setNote] = useState('')

  function salir() {
    clear()
    navigate('/login', { replace: true })
  }

  return (
    <ProposalShell session={exampleSession} onLogout={salir} crumb="Configuración">
      <main
        id="vista"
        tabIndex={-1}
        className="mx-auto flex w-full max-w-[1480px] flex-col gap-6 px-4 py-8 sm:px-8"
      >
        <div className="max-w-xl">
          <h1 className="m-0 font-[Montserrat,Arial,sans-serif] text-[30px] leading-[38px] font-bold tracking-[-0.01em]">
            Configuración
          </h1>
          <p className="mt-1 text-[#434E5F]">
            Tu perfil, tu firma y los avisos que recibes por correo. Estos datos aparecen en los
            reportes que autorizas.
          </p>
        </div>
        <div className="grid items-start gap-6 min-[1100px]:grid-cols-[minmax(0,1fr)_320px]">
          <div className="flex min-w-0 flex-col gap-6">
            <ConfigProfile
              name={exampleSession.name}
              initials={exampleSession.initials}
              draft={profile}
              onChange={setProfile}
            />
            <ConfigSignature
              name={exampleSession.name}
              grado={profile.grado}
              cargo={profile.cargo}
              cedula={profile.cedula}
              mail={profile.mail}
              tel={profile.tel}
              signature={signature}
              onChange={setSignature}
            />
            <div className="flex flex-wrap items-center justify-end gap-3">
              {note === 'perfil' ? (
                <p className="m-0 text-xs text-[#596679]">Este ejemplo no guarda.</p>
              ) : null}
              <button
                type="button"
                className="inline-flex h-10 cursor-pointer items-center rounded-lg border-0 bg-[#26468A] px-4 text-sm font-semibold text-white hover:bg-[#18336D]"
                onClick={() => setNote('perfil')}
              >
                Guardar perfil
              </button>
            </div>
          </div>
          <div className="flex flex-col gap-3">
            <ConfigNotices
              notices={notices}
              onChange={setNotices}
              onSave={() => setNote('avisos')}
            />
            {note === 'avisos' ? (
              <p className="m-0 text-xs text-[#596679]">Este ejemplo no guarda.</p>
            ) : null}
          </div>
        </div>
      </main>
    </ProposalShell>
  )
}
