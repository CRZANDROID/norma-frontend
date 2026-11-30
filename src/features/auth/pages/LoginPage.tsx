import { useId, useRef, useState, type FormEvent } from 'react'
import { Navigate, useLocation, useNavigate } from 'react-router-dom'
import { fetchMe, login } from '@/features/auth/api/auth-api'
import logo from '@/features/auth/assets/norma-logo-login.svg'
import { mapAuthError } from '@/features/auth/lib/auth-errors'
import { previewProfile } from '@/features/auth/lib/preview-profile'
import { designPreview, useApiMock } from '@/shared/lib/utils'
import { useAuthStore } from '@/store/auth-store'

const fieldClass =
  'h-12 w-full rounded-lg border border-[#738095] bg-white px-3 font-[Inter,Helvetica_Neue,Arial,sans-serif] text-sm leading-[22px] text-[#142744] outline-none placeholder:text-[#738095] focus:border-[#395EAD] focus:shadow-[0_0_0_3px_#C8DBFF] disabled:cursor-not-allowed disabled:opacity-60'

export function LoginPage() {
  const navigate = useNavigate()
  const location = useLocation()
  const accessToken = useAuthStore((s) => s.accessToken)
  const loading = useAuthStore((s) => s.loading)
  const setAccessToken = useAuthStore((s) => s.setAccessToken)
  const setProfile = useAuthStore((s) => s.setProfile)
  const clear = useAuthStore((s) => s.clear)
  const formId = useId()
  const emailRef = useRef<HTMLInputElement>(null)

  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [submitting, setSubmitting] = useState(false)

  const from =
    (location.state as { from?: string } | null)?.from &&
    (location.state as { from?: string }).from !== '/login'
      ? (location.state as { from: string }).from
      : '/clientes'

  if (designPreview || (!loading && accessToken)) {
    return <Navigate to={from} replace />
  }

  async function onSubmit(e: FormEvent) {
    e.preventDefault()
    setError(null)
    setSubmitting(true)

    try {
      if (useApiMock) {
        setAccessToken('preview-token')
        setProfile({
          ...previewProfile,
          email: email.trim() || previewProfile.email,
        })
        navigate(from, { replace: true })
        return
      }

      const { accessToken: token, user } = await login({
        email: email.trim(),
        password,
      })

      setAccessToken(token)
      setProfile(user)

      try {
        const profile = await fetchMe()
        setProfile(profile)
      } catch {
        // Login ya trajo user; /auth/me es best-effort para memberships frescos.
      }

      navigate(from, { replace: true })
    } catch (err) {
      clear()
      setError(mapAuthError(err))
      emailRef.current?.focus()
    } finally {
      setSubmitting(false)
    }
  }

  const canSubmit = Boolean(email.trim()) && Boolean(password)
  const titleId = `${formId}-title`
  const errorId = `${formId}-error`
  const invalid = Boolean(error)

  return (
    <div className="min-h-screen bg-[linear-gradient(160deg,#0D1A30_0%,#142744_36%,#3A2A73_76%,#6B2A80_100%)] text-white">
      <div className="mx-auto grid min-h-screen w-full max-w-[1280px] items-center gap-12 px-[clamp(20px,6vw,96px)] py-12 [grid-template-columns:repeat(auto-fit,minmax(320px,1fr))]">
        <div className="flex flex-col items-center gap-7 text-center">
          <img
            src={logo}
            alt="Norma, inteligencia en regulación sanitaria"
            className="h-auto w-[min(280px,64vw)]"
          />
          <p className="max-w-[340px] font-[Inter,Helvetica_Neue,Arial,sans-serif] text-base leading-[26px] text-[#C8DBFF]">
            Vigilancia regulatoria de día y de noche para tus clientes.
          </p>
        </div>

        <form
          className="flex w-full max-w-[460px] flex-col gap-4 justify-self-center rounded-3xl bg-white p-10 text-[#142744] shadow-[0_18px_40px_rgba(13,26,48,0.4)]"
          onSubmit={(e) => void onSubmit(e)}
          noValidate
          aria-labelledby={titleId}
        >
          <div className="flex flex-col gap-1 text-center">
            <h1
              id={titleId}
              className="m-0 font-[Montserrat,Arial,sans-serif] text-2xl font-semibold leading-8 text-[#142744]"
            >
              Iniciar sesión
            </h1>
            <p className="font-[Inter,Helvetica_Neue,Arial,sans-serif] text-sm leading-[22px] text-[#596679]">
              Ingresa tus credenciales para entrar a NORMA.
            </p>
          </div>

          <div className="flex flex-col gap-1.5">
            <label
              htmlFor={`${formId}-email`}
              className="font-[Inter,Helvetica_Neue,Arial,sans-serif] text-[13px] font-semibold leading-5 text-[#142744]"
            >
              Correo
            </label>
            <input
              ref={emailRef}
              id={`${formId}-email`}
              name="email"
              className={fieldClass}
              type="email"
              autoComplete="email"
              autoFocus
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="nombre@norma.mx"
              disabled={submitting}
              aria-invalid={invalid}
              aria-describedby={invalid ? errorId : undefined}
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <label
              htmlFor={`${formId}-password`}
              className="font-[Inter,Helvetica_Neue,Arial,sans-serif] text-[13px] font-semibold leading-5 text-[#142744]"
            >
              Contraseña
            </label>
            <div className="relative">
              <input
                id={`${formId}-password`}
                name="password"
                className={`${fieldClass} pr-12`}
                type={showPassword ? 'text' : 'password'}
                autoComplete="current-password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                disabled={submitting}
                aria-invalid={invalid}
                aria-describedby={invalid ? errorId : undefined}
              />
              <button
                type="button"
                className="absolute top-1 right-1 flex size-10 cursor-pointer items-center justify-center rounded-lg border-0 bg-transparent text-[#596679] focus-visible:outline-none focus-visible:shadow-[0_0_0_2px_#fff,0_0_0_4px_#709AEE]"
                onClick={() => setShowPassword((v) => !v)}
                aria-label={
                  showPassword ? 'Ocultar contraseña' : 'Mostrar contraseña'
                }
              >
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.75"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden
                >
                  <path d="M2.5 12s3.5-6.5 9.5-6.5S21.5 12 21.5 12s-3.5 6.5-9.5 6.5S2.5 12 2.5 12zM9.5 12a2.5 2.5 0 1 0 5 0a2.5 2.5 0 1 0-5 0" />
                </svg>
              </button>
            </div>
          </div>

          {error ? (
            <p
              id={errorId}
              role="alert"
              className="font-[Inter,Helvetica_Neue,Arial,sans-serif] text-xs font-medium leading-4 text-[#B92323]"
            >
              {error}
            </p>
          ) : null}

          <button
            type="submit"
            className="inline-flex h-12 w-full cursor-pointer items-center justify-center rounded-lg border-0 bg-[#26468A] font-[Inter,Helvetica_Neue,Arial,sans-serif] text-base font-semibold leading-5 text-white hover:bg-[#18336D] focus-visible:outline-none focus-visible:shadow-[0_0_0_2px_#fff,0_0_0_4px_#709AEE] disabled:cursor-not-allowed disabled:opacity-100"
            disabled={submitting || !canSubmit}
          >
            Entrar
          </button>
        </form>
      </div>
    </div>
  )
}
