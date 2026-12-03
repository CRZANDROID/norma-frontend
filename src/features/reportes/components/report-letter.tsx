import mark from '@/features/shell/assets/norma-mark.svg'
import { useExampleClients } from '@/features/clients/rework/data/example-clients'
import type { ExampleReport, FindingCategory } from '@/features/reportes/data/example-reports'

const categoryLabel: Record<FindingCategory, string> = {
  critico: 'Crítico',
  importante: 'Importante',
  posible: 'Posible interés',
  contexto: 'Contexto',
}

const categoryClass: Record<FindingCategory, string> = {
  critico: 'bg-[#FFE3DF] text-[#950911]',
  importante: 'bg-[#FAEAD6] text-[#704300]',
  posible: 'bg-[#DFF1F3] text-[#005A62]',
  contexto: 'bg-[#EAEDF2] text-[#596679]',
}

const folios: Record<string, string> = {
  etiquetado: 'NRM-2026-1142',
  impuestos: 'NRM-2026-1143',
  comercio: 'NRM-2026-1144',
  suplementos: 'NRM-2026-1145',
}

function countLine(report: ExampleReport) {
  const included = report.findings.filter((finding) => finding.included)
  const count = (category: FindingCategory) =>
    included.filter((finding) => finding.category === category).length
  const parts = [
    count('critico')
      ? `${count('critico')} ${count('critico') === 1 ? 'crítico' : 'críticos'}`
      : '',
    count('importante')
      ? `${count('importante')} ${count('importante') === 1 ? 'importante' : 'importantes'}`
      : '',
    count('posible') ? `${count('posible')} de posible interés` : '',
  ].filter(Boolean)
  if (!included.length) return 'ningún asunto'
  return `${included.length} ${included.length === 1 ? 'asunto' : 'asuntos'}: ${parts.join(', ') || 'de contexto'}`
}

export function ReportLetter({ report }: { report: ExampleReport }) {
  const clients = useExampleClients()
  const client = clients.find((item) => item.name === report.client)
  const contact = client?.contacts[client.principal ?? 0] ?? client?.contacts[0]
  const included = report.findings.filter((finding) => finding.included)
  const signed = report.status !== 'espera'
  const signer = report.authorizer || report.responsible
  const folio = folios[report.id] ?? 'NRM-2026-1100'

  return (
    <section
      className="flex flex-col items-center gap-4 rounded-2xl bg-[#EAEDF2] px-4 py-6 sm:px-8 sm:py-8"
      aria-label="Vista previa del PDF"
    >
      <p className="m-0 text-xs font-semibold tracking-[0.08em] text-[#596679] uppercase">
        Así lo recibiría el cliente · simulación, no es un archivo
      </p>
      <article className="relative flex w-full max-w-[816px] flex-col bg-white px-6 py-8 text-left text-[12.5px] leading-[1.6] text-[#142744] shadow-[0_6px_16px_rgba(20,39,68,0.16)] sm:px-[72px] sm:pt-11 sm:pb-10">
        {signed ? null : (
          <span
            aria-hidden
            className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 -rotate-[30deg] font-[Montserrat,Arial,sans-serif] text-6xl font-bold tracking-[0.1em] text-[rgba(185,35,35,0.08)] sm:text-8xl"
          >
            BORRADOR
          </span>
        )}
        <header className="flex items-center justify-between gap-6">
          <img src={mark} alt="" className="h-12 w-12" />
          <div className="text-right text-[10px] leading-[15px] text-[#596679]">
            <p className="m-0 font-[Montserrat,Arial,sans-serif] text-[13px] leading-[18px] font-bold tracking-[0.12em] text-[#142744]">
              NORMA
            </p>
            <p className="m-0">Consultoría en regulación sanitaria</p>
            <p className="m-0">Ciudad de México</p>
          </div>
        </header>
        <div className="mt-4 h-[3px] rounded-sm bg-[linear-gradient(90deg,#26468A_0%,#6B2A80_50%,#BE2B66_100%)]" />
        <div className="flex flex-col gap-3 pt-6">
          <div className="text-right">
            <p className="m-0">Ciudad de México, a 14 de noviembre de 2026.</p>
            <p className="m-0 font-[JetBrains_Mono,Menlo,Consolas,monospace] text-[10.5px] text-[#596679]">
              Folio: {folio}
            </p>
          </div>
          <div className="leading-normal">
            <p className="m-0 font-semibold">{(contact?.name ?? '—').toUpperCase()}</p>
            {contact?.role ? <p className="m-0">{contact.role}</p> : null}
            <p className="m-0 font-semibold">{client?.legalName || report.client}</p>
            <p className="m-0 mt-1.5 font-semibold tracking-[0.06em]">P r e s e n t e</p>
          </div>
          <p className="m-0 border-l-[3px] border-[#6B2A80] bg-[#FCF3FF] px-3 py-2">
            <span className="font-semibold">Asunto:</span> {report.title}. Periodo analizado:{' '}
            {report.period}.
          </p>
          <p className="m-0 text-justify">
            Por este medio, NORMA le hace llegar el reporte de riesgo regulatorio del periodo
            señalado, a partir de lo publicado sobre {report.topics}. En el periodo se
            identificaron {countLine(report)}.
          </p>
          <p className="m-0 mt-1 font-[Montserrat,Arial,sans-serif] text-[13px] leading-5 font-semibold text-[#26468A]">
            I. Resumen ejecutivo
          </p>
          <p className="m-0 text-justify">
            {included.length
              ? `Los asuntos que entran a este reporte son: ${included.map((finding) => finding.title).join('; ')}.`
              : 'Ningún hallazgo entra a este reporte.'}
          </p>
          <p className="m-0 mt-1 font-[Montserrat,Arial,sans-serif] text-[13px] leading-5 font-semibold text-[#26468A]">
            II. Hallazgos
          </p>
          {included.map((finding, index) => (
            <div key={finding.id} className="flex flex-col gap-1 border-t border-[#EAEDF2] py-2.5">
              <p className="m-0 text-[13px] font-semibold">
                {index + 1}. {finding.title}
              </p>
              <p className="m-0 text-[11px] text-[#434E5F]">
                <span
                  className={`mr-1 inline-block rounded px-2 text-[10.5px] font-semibold ${categoryClass[finding.category]}`}
                >
                  {categoryLabel[finding.category]}
                </span>
                {finding.source} · Publicado el {finding.date}
              </p>
              <p className="m-0 text-justify">
                <span className="font-semibold">Descripción.</span> {finding.detail}
              </p>
              <p className="m-0 text-[10.5px] text-[#596679]">
                <span className="font-semibold">Fuente:</span> {finding.link}
              </p>
            </div>
          ))}
          <div className="mt-2 flex flex-col gap-0.5">
            <p className="m-0 text-justify">
              Quedamos a sus órdenes para ampliar cualquiera de los puntos de este reporte.
            </p>
            <p className="m-0 mt-3.5">Atentamente,</p>
            <div className="mt-2 mb-1.5 flex h-[66px] w-[260px] items-end border-b border-[#142744] pb-0.5">
              {signed ? (
                <span className="font-['Segoe_Script','Brush_Script_MT',cursive] text-[40px] leading-none text-[#18336D] -rotate-3">
                  {signer}
                </span>
              ) : (
                <span className="pb-1.5 text-[11px] text-[#738095] italic">
                  Firma pendiente de autorización
                </span>
              )}
            </div>
            <p className="m-0 font-semibold">{signer}</p>
            <p className="m-0">
              {signer === 'Alejandra Mota'
                ? 'Especialista en Regulación Sanitaria'
                : 'Asesor en regulación sanitaria'}
            </p>
            <p className="m-0 font-semibold">NORMA · Consultoría en regulación sanitaria</p>
          </div>
        </div>
        <footer className="mt-6 flex flex-wrap justify-between gap-4 border-t border-[#D5DBE4] pt-2.5 text-[9.5px] text-[#738095]">
          <span>Documento de ejemplo dirigido a {report.client}. Elaborado con NORMA.</span>
          <span className="font-[JetBrains_Mono,Menlo,Consolas,monospace]">
            {folio} · Página 1 de 1
          </span>
        </footer>
      </article>
    </section>
  )
}
