import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import {
  blankClient,
  exampleSources,
  saveExampleClient,
  type ExampleClient,
  type ExampleContact,
} from '@/features/clients/rework/data/example-clients'
import { Button } from '@/shared/ui/button'
import { Input } from '@/shared/ui/input'

type ClientFichaFormProps = {
  client: ExampleClient | null
}

type FieldError =
  | 'nombre'
  | 'rs'
  | 'rfc'
  | 'cp'
  | 'contactos'
  | 'incompleto'
  | null

const searchWeek = [
  { id: 'lun', label: 'Lun' },
  { id: 'mar', label: 'Mar' },
  { id: 'mie', label: 'Mié' },
  { id: 'jue', label: 'Jue' },
  { id: 'vie', label: 'Vie' },
  { id: 'sab', label: 'Sáb' },
  { id: 'dom', label: 'Dom' },
]

const inputClass =
  'h-10 w-full rounded-lg border border-[#738095] bg-white px-3 text-sm text-[#142744] outline-none placeholder:text-[#738095] focus:border-[#395EAD] focus:shadow-[0_0_0_3px_#C8DBFF]'

function invalidClass(active: boolean) {
  return active ? 'border-[#B92323]' : ''
}

function slugify(value: string) {
  return value
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
}

export function ClientFichaForm({ client }: ClientFichaFormProps) {
  const navigate = useNavigate()
  const draft = client ?? blankClient()
  const [form, setForm] = useState<ExampleClient>(draft)
  const [error, setError] = useState<FieldError>(null)
  const creating = client === null

  function patch(partial: Partial<ExampleClient>) {
    setForm((current) => ({ ...current, ...partial }))
  }

  function patchContact(index: number, partial: Partial<ExampleContact>) {
    setForm((current) => ({
      ...current,
      contacts: current.contacts.map((contact, contactIndex) =>
        contactIndex === index ? { ...contact, ...partial } : contact,
      ),
    }))
  }

  function validate(): FieldError {
    if (!form.name.trim()) return 'nombre'
    if (!form.legalName.trim()) return 'rs'
    const rfc = form.rfc.trim()
    if (rfc.length !== 12 && rfc.length !== 13) return 'rfc'
    if (!/^\d{5}$/.test(form.postalCode.trim())) return 'cp'
    if (!form.contacts.length) return 'contactos'
    if (form.contacts.some((contact) => !contact.name.trim() || !contact.email.trim())) {
      return 'incompleto'
    }
    return null
  }

  function onSave() {
    const nextError = validate()
    setError(nextError)
    if (nextError) return
    const saved: ExampleClient = {
      ...form,
      name: form.name.trim(),
      slug: form.slug || slugify(form.name),
      email: form.email.trim(),
      phone: form.phone.trim(),
      rfc: form.rfc.trim().toUpperCase(),
      postalCode: form.postalCode.trim(),
    }
    saveExampleClient(saved)
    navigate('/clientes')
  }

  const linkedSources = exampleSources.filter((source) =>
    form.sourceIds.includes(source.id),
  )

  return (
    <form
      className="flex flex-col gap-6"
      noValidate
      onSubmit={(event) => {
        event.preventDefault()
        onSave()
      }}
    >
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="m-0 text-[13px] text-[#596679]">Clientes</p>
          <h1 className="m-0 font-[Montserrat,Arial,sans-serif] text-[30px] leading-[38px] font-bold">
            {creating ? 'Nuevo cliente' : form.name || 'Ficha del cliente'}
          </h1>
        </div>
        <div className="flex gap-2">
          <Link
            to="/clientes"
            className="inline-flex h-10 items-center rounded-lg border border-[#738095] bg-white px-4 text-sm font-semibold text-[#142744] no-underline hover:bg-[#F5F7F9]"
          >
            Cancelar
          </Link>
          <button
            type="submit"
            className="inline-flex h-10 cursor-pointer items-center rounded-lg border-0 bg-[#26468A] px-4 text-sm font-semibold text-white hover:bg-[#18336D]"
          >
            {creating ? 'Agregar cliente' : 'Guardar cambios'}
          </button>
        </div>
      </div>

      <section className="grid gap-4 rounded-2xl border border-[#D5DBE4] bg-white p-6 md:grid-cols-2">
        <label className="flex flex-col gap-1.5 text-[13px] font-semibold">
          Nombre
          <input
            className={`${inputClass} ${invalidClass(error === 'nombre')}`}
            value={form.name}
            placeholder="Laboratorios del Bajío"
            onChange={(event) => patch({ name: event.target.value })}
          />
          {error === 'nombre' ? (
            <span className="text-xs font-medium text-[#B92323]">
              Escribe el nombre del cliente.
            </span>
          ) : null}
        </label>
        <label className="flex flex-col gap-1.5 text-[13px] font-semibold">
          Correo
          <input
            className={inputClass}
            type="email"
            value={form.email}
            placeholder="contacto@empresa.mx"
            onChange={(event) => patch({ email: event.target.value })}
          />
        </label>
        <label className="flex flex-col gap-1.5 text-[13px] font-semibold">
          Teléfono
          <input
            className={inputClass}
            type="tel"
            value={form.phone}
            placeholder="+52 55 1234 5678"
            onChange={(event) => patch({ phone: event.target.value })}
          />
        </label>
        <label className="flex flex-col gap-1.5 text-[13px] font-semibold md:col-span-2">
          Giro
          <input
            className={inputClass}
            value={form.giro}
            placeholder="Medicamentos genéricos y de libre venta"
            onChange={(event) => patch({ giro: event.target.value })}
          />
        </label>
        <div className="flex items-center justify-between gap-4 rounded-xl border border-[#D5DBE4] px-4 py-3 md:col-span-2">
          <div>
            <p className="m-0 text-sm font-semibold">Cliente automático</p>
            <p className="m-0 text-[13px] text-[#596679]">Apagado al inicio. Nada se envía solo.</p>
          </div>
          <button
            type="button"
            role="switch"
            aria-checked={form.automatic}
            aria-label="Cliente automático"
            className={`flex h-6 w-11 cursor-pointer items-center rounded-full border-0 p-0.5 ${form.automatic ? 'bg-[#26468A]' : 'bg-[#738095]'}`}
            onClick={() => patch({ automatic: !form.automatic })}
          >
            <span
              className={`size-5 rounded-full bg-white transition-transform ${form.automatic ? 'translate-x-5' : ''}`}
            />
          </button>
        </div>
      </section>

      <section className="flex flex-col gap-3 rounded-xl border border-[#D5DBE4] p-4">
        <p className="m-0 text-[13px] font-semibold">Datos fiscales</p>
        <label className="flex flex-col gap-1.5 text-[13px] font-semibold">
          Razón social
          <input
            className={`${inputClass} ${invalidClass(error === 'rs')}`}
            value={form.legalName}
            onChange={(event) => patch({ legalName: event.target.value })}
          />
          {error === 'rs' ? (
            <span className="text-xs font-medium text-[#B92323]">Escribe la razón social.</span>
          ) : null}
        </label>
        <div className="grid gap-3 md:grid-cols-2">
          <label className="flex flex-col gap-1.5 text-[13px] font-semibold">
            RFC
            <input
              className={`${inputClass} font-[JetBrains_Mono,Menlo,Consolas,monospace] uppercase ${invalidClass(error === 'rfc')}`}
              value={form.rfc}
              maxLength={13}
              onChange={(event) => patch({ rfc: event.target.value.toUpperCase() })}
            />
            {error === 'rfc' ? (
              <span className="text-xs font-medium text-[#B92323]">
                Revisa el RFC: 12 o 13 caracteres.
              </span>
            ) : null}
          </label>
          <label className="flex flex-col gap-1.5 text-[13px] font-semibold">
            Código postal
            <input
              className={`${inputClass} font-[JetBrains_Mono,Menlo,Consolas,monospace] ${invalidClass(error === 'cp')}`}
              inputMode="numeric"
              maxLength={5}
              placeholder="64000"
              value={form.postalCode}
              onChange={(event) =>
                patch({ postalCode: event.target.value.replace(/\D/g, '').slice(0, 5) })
              }
            />
            {error === 'cp' ? (
              <span className="text-xs font-medium text-[#B92323]">5 dígitos.</span>
            ) : null}
          </label>
        </div>
        <div className="grid gap-3 md:grid-cols-2">
          <label className="flex flex-col gap-1.5 text-[13px] font-semibold">
            Uso CFDI
            <input
              className={`${inputClass} font-[JetBrains_Mono,Menlo,Consolas,monospace]`}
              spellCheck={false}
              placeholder="G03"
              value={form.cfdi}
              onChange={(event) => patch({ cfdi: event.target.value })}
            />
          </label>
          <label className="flex flex-col gap-1.5 text-[13px] font-semibold">
            Régimen fiscal
            <input
              className={`${inputClass} font-[JetBrains_Mono,Menlo,Consolas,monospace]`}
              spellCheck={false}
              placeholder="601"
                value={form.taxRegime}
              onChange={(event) => patch({ taxRegime: event.target.value })}
            />
          </label>
        </div>
        <label className="flex flex-col gap-1.5 text-[13px] font-semibold">
          Domicilio
          <input
            className={inputClass}
            value={form.address}
            placeholder="Calle, número, colonia, municipio y estado"
            onChange={(event) => patch({ address: event.target.value })}
          />
        </label>
      </section>

      <section className="flex flex-col gap-3">
        <div className="flex items-center justify-between gap-3">
          <p className="m-0 text-[13px] font-semibold">Contactos que reciben los reportes</p>
          <button
            type="button"
            className="inline-flex h-8 cursor-pointer items-center gap-1 border-0 bg-transparent px-3 text-[13px] font-semibold text-[#26468A] hover:bg-[#E3EDFF]"
            onClick={() =>
              patch({
                contacts: [...form.contacts, { name: '', role: '', phone: '', email: '' }],
              })
            }
          >
            Agregar contacto
          </button>
        </div>
        <div className="flex flex-col gap-3">
          {form.contacts.map((contact, index) => (
            <div
              key={index}
              className="grid gap-2 rounded-xl border border-[#EAEDF2] p-3 md:grid-cols-[auto_1fr_1fr_1fr_1fr_auto] md:items-center"
            >
              <label className="flex items-center justify-center gap-2 text-[13px]">
                <input
                  type="radio"
                  name="principal"
                  checked={form.principal === index}
                  onChange={() => patch({ principal: index })}
                />
                <span className="md:sr-only">Principal</span>
              </label>
              <input
                className={inputClass}
                aria-label={`Nombre del contacto ${index + 1}`}
                placeholder="Nombre y apellido"
                value={contact.name}
                onChange={(event) => patchContact(index, { name: event.target.value })}
              />
              <input
                className={inputClass}
                aria-label={`Cargo del contacto ${index + 1}`}
                placeholder="Cargo"
                value={contact.role}
                onChange={(event) => patchContact(index, { role: event.target.value })}
              />
              <input
                className={inputClass}
                aria-label={`Teléfono del contacto ${index + 1}`}
                placeholder="+52 55 1234 5678"
                value={contact.phone}
                onChange={(event) => patchContact(index, { phone: event.target.value })}
              />
              <input
                className={inputClass}
                type="email"
                aria-label={`Correo del contacto ${index + 1}`}
                placeholder="nombre@empresa.mx"
                value={contact.email}
                onChange={(event) => patchContact(index, { email: event.target.value })}
              />
              <button
                type="button"
                className="h-10 cursor-pointer rounded-lg border-0 bg-transparent px-2 text-[13px] font-semibold text-[#B92323] hover:bg-[#FFE3DF] disabled:opacity-40"
                disabled={form.contacts.length === 1}
                onClick={() => {
                  const contacts = form.contacts.filter((_, contactIndex) => contactIndex !== index)
                  const principal = Math.min(form.principal, contacts.length - 1)
                  patch({ contacts, principal })
                }}
              >
                Quitar
              </button>
            </div>
          ))}
        </div>
        {error === 'contactos' ? (
          <p className="m-0 text-xs font-medium text-[#B92323]" role="alert">
            Agrega al menos un contacto.
          </p>
        ) : null}
        {error === 'incompleto' ? (
          <p className="m-0 text-xs font-medium text-[#B92323]" role="alert">
            Cada contacto necesita al menos nombre y correo.
          </p>
        ) : (
          <p className="m-0 text-xs text-[#596679]">
            Nombre y correo son obligatorios. El círculo marca al contacto principal.
          </p>
        )}
      </section>

      <section className="flex flex-col gap-3">
        <div>
          <p className="m-0 text-[13px] font-semibold">Fuentes ligadas</p>
          <p className="m-0 text-sm text-[#434E5F]">
            {linkedSources.length === 1
              ? '1 fuente ligada'
              : `${linkedSources.length} fuentes ligadas`}
            {linkedSources.length
              ? `: ${linkedSources.map((source) => source.name).join(', ')}.`
              : '.'}
          </p>
        </div>
        <div className="grid gap-2 sm:grid-cols-2">
          {exampleSources.map((source) => {
            const checked = form.sourceIds.includes(source.id)
            return (
              <label
                key={source.id}
                className="flex min-h-11 items-center gap-3 rounded-lg border border-[#D5DBE4] px-3 text-sm"
              >
                <input
                  type="checkbox"
                  className="size-4 accent-[#26468A]"
                  checked={checked}
                  onChange={() =>
                    patch({
                      sourceIds: checked
                        ? form.sourceIds.filter((id) => id !== source.id)
                        : [...form.sourceIds, source.id],
                    })
                  }
                />
                {source.name}
              </label>
            )
          })}
        </div>
      </section>

      <section className="flex flex-col gap-3 rounded-2xl border border-[#D5DBE4] bg-white p-6">
        <p className="m-0 text-[13px] font-semibold">Horario de rastreo</p>
        <p className="m-0 text-xs text-[#596679]">
          Días y hora en que se recorren las fuentes de este cliente.
        </p>
        <div className="flex flex-wrap gap-2" role="group" aria-label="Días de rastreo">
          {searchWeek.map((day) => {
            const days = form.searchDays ?? []
            const on = days.includes(day.id)
            return (
              <Button
                key={day.id}
                type="button"
                size="sm"
                variant={on ? 'default' : 'outline'}
                aria-pressed={on}
                onClick={() =>
                  patch({
                    searchDays: on
                      ? days.filter((item) => item !== day.id)
                      : [...days, day.id],
                  })
                }
              >
                {day.label}
              </Button>
            )
          })}
        </div>
        <label className="flex max-w-xs flex-col gap-1.5 text-[13px] font-semibold" htmlFor="cliente-rastreo">
          Hora de rastreo
          <Input
            id="cliente-rastreo"
            type="time"
            value={form.searchHour}
            onChange={(event) => patch({ searchHour: event.target.value })}
          />
        </label>
      </section>
    </form>
  )
}
