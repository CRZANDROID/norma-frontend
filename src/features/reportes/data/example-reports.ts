import { useSyncExternalStore } from 'react'

export type ReportStatus = 'espera' | 'programado' | 'enviado' | 'fallido'

export type ReportRisk = 'critico' | 'importante' | 'posible'

export type FindingCategory = 'critico' | 'importante' | 'posible' | 'contexto'

export type ExampleFinding = {
  id: string
  title: string
  detail: string
  source: string
  date: string
  link: string
  category: FindingCategory
  nuevo: boolean
  included: boolean
  example: boolean
  meaning: string
}

export type ReportRun = {
  at: string
  outcome: 'bien' | 'fallas' | 'no'
}

export type ReportLog = {
  at: string
  who: string
  change: string
}

export type ExampleReport = {
  id: string
  title: string
  task: string
  client: string
  risk: ReportRisk
  period: string
  format: string
  news: number
  generated: string
  responsible: string
  authorizer: string
  sentAt: string
  status: ReportStatus
  runs: ReportRun[]
  sourcesRead: string
  topics: string
  delivery: string
  findings: ExampleFinding[]
  trace: ReportLog[]
}

const seed: ExampleReport[] = [
  {
    id: 'etiquetado',
    title: 'Riesgo regulatorio · etiquetado frontal',
    task: 'Etiquetado frontal',
    client: 'Coca-Cola México',
    risk: 'critico',
    period: '09–13 nov',
    format: 'Ejecutivo',
    news: 2,
    generated: '12 nov, 10:18',
    responsible: 'Alejandra Mota',
    authorizer: '',
    sentAt: '',
    status: 'espera',
    runs: [
      { at: '12 nov, 10:15', outcome: 'fallas' },
      { at: '10 nov, 10:00', outcome: 'bien' },
    ],
    sourcesRead: '4 fuentes',
    topics: 'etiquetado y bebidas',
    delivery: 'Viernes a las 18:00. Con autorización.',
    findings: [
      {
        id: 'sello',
        title: 'Advertencia de azúcares en la cara principal',
        detail:
          'El Diario Oficial publica el acuerdo que exige el sello en bebidas con azúcares añadidos.',
        source: 'Diario Oficial de la Federación',
        date: '12 nov 2026',
        link: 'https://www.dof.gob.mx/ejemplo-sello',
        category: 'critico',
        nuevo: true,
        included: true,
        example: false,
        meaning:
          'Coca-Cola vende bebidas no alcohólicas en todo el país. Este sello la obliga a cambiar la etiqueta de esos productos.',
      },
      {
        id: 'iniciativa',
        title: 'Iniciativa para ampliar el sello',
        detail: 'La Gaceta trae una propuesta que agranda el espacio del etiquetado frontal.',
        source: 'Gaceta Parlamentaria, Cámara de Diputados',
        date: '10 nov 2026',
        link: 'https://www.gaceta.diputados.gob.mx/ejemplo-sello',
        category: 'importante',
        nuevo: true,
        included: true,
        example: false,
        meaning:
          'Si la iniciativa avanza, Coca-Cola tendría que rehacer el empaque de sus bebidas.',
      },
      {
        id: 'foro',
        title: 'Foro sobre publicidad de bebidas',
        detail: 'Un foro de la industria comenta el sello, sin una norma nueva.',
        source: 'COFEPRIS, comunicados y guías',
        date: '8 nov 2026',
        link: 'https://www.gob.mx/cofepris/ejemplo-foro',
        category: 'contexto',
        nuevo: false,
        included: false,
        example: false,
        meaning:
          'Es un comentario de la industria, no una norma. Hoy no cambia la venta de bebidas de Coca-Cola.',
      },
    ],
    trace: [
      {
        at: '12 nov 2026, 10:18',
        who: 'NORMA',
        change: 'generó el PDF.',
      },
      {
        at: '12 nov 2026, 11:02',
        who: 'Alejandra Mota',
        change: 'sacó el hallazgo Foro sobre publicidad de bebidas.',
      },
    ],
  },
  {
    id: 'impuestos',
    title: 'Riesgo regulatorio · impuestos a bebidas',
    task: 'Impuestos a bebidas',
    client: 'Coca-Cola México',
    risk: 'importante',
    period: '01–11 nov',
    format: 'Detallado',
    news: 1,
    generated: '11 nov, 09:12',
    responsible: 'Alejandra Mota',
    authorizer: 'Alejandra Mota',
    sentAt: '11 nov, 18:00',
    status: 'enviado',
    runs: [{ at: '11 nov, 09:00', outcome: 'bien' }],
    sourcesRead: '4 fuentes',
    topics: 'impuestos y bebidas saborizadas',
    delivery: 'Lunes y jueves a las 09:00. Se envió directo.',
    findings: [
      {
        id: 'cuota',
        title: 'Cuota del IEPS a bebidas saborizadas',
        detail: 'El paquete económico propone ajustar la cuota por litro.',
        source: 'Diario Oficial de la Federación',
        date: '11 nov 2026',
        link: 'https://www.dof.gob.mx/ejemplo-ieps',
        category: 'importante',
        nuevo: false,
        included: true,
        example: false,
        meaning:
          'Subir la cuota por litro pega al precio de las bebidas no alcohólicas de Coca-Cola.',
      },
      {
        id: 'base',
        title: 'Comentario sobre la base del impuesto',
        detail: 'Una nota de prensa habla de la base, sin un texto oficial.',
        source: 'Gaceta Parlamentaria, Cámara de Diputados',
        date: '4 nov 2026',
        link: 'https://www.gaceta.diputados.gob.mx/ejemplo-ieps',
        category: 'posible',
        nuevo: true,
        included: false,
        example: false,
        meaning:
          'Habla de la base del impuesto sin un texto oficial. Conviene seguirlo; todavía no cambia el giro de bebidas.',
      },
    ],
    trace: [
      {
        at: '11 nov 2026, 09:12',
        who: 'NORMA',
        change: 'generó el PDF.',
      },
      {
        at: '11 nov 2026, 11:40',
        who: 'Alejandra Mota',
        change: 'sacó el hallazgo Comentario sobre la base del impuesto.',
      },
      {
        at: '11 nov 2026, 18:00',
        who: 'Alejandra Mota',
        change: 'autorizó el envío.',
      },
      {
        at: '11 nov 2026, 18:00',
        who: 'El correo',
        change: 'salió.',
      },
    ],
  },
  {
    id: 'comercio',
    title: 'Comercio electrónico de la semana',
    task: 'Comercio electrónico',
    client: 'Mercado Libre',
    risk: 'posible',
    period: '03–07 nov',
    format: 'Corto',
    news: 0,
    generated: '7 nov, 08:40',
    responsible: 'Ricardo Ibarra',
    authorizer: 'Ricardo Ibarra',
    sentAt: '16 nov, 09:00',
    status: 'programado',
    runs: [{ at: '7 nov, 08:40', outcome: 'bien' }],
    sourcesRead: '2 fuentes',
    topics: 'comercio electrónico y publicidad',
    delivery: 'Programado para el 16 nov a las 09:00.',
    findings: [
      {
        id: 'marketplace',
        title: 'Consulta sobre publicidad en marketplaces',
        detail: 'La autoridad pide comentarios sobre avisos de productos de salud.',
        source: 'COFEPRIS, comunicados y guías',
        date: '6 nov 2026',
        link: 'https://www.gob.mx/cofepris/ejemplo-marketplace',
        category: 'posible',
        nuevo: false,
        included: true,
        example: false,
        meaning:
          'Mercado Libre vende productos de salud en línea. Esta consulta puede cambiar cómo se anuncian.',
      },
    ],
    trace: [
      {
        at: '7 nov 2026, 08:40',
        who: 'NORMA',
        change: 'generó el PDF.',
      },
      {
        at: '7 nov 2026, 12:10',
        who: 'Ricardo Ibarra',
        change: 'autorizó el envío para el 16 nov a las 09:00.',
      },
      {
        at: '7 nov 2026, 12:10',
        who: 'El correo',
        change: 'todavía no sale.',
      },
    ],
  },
  {
    id: 'suplementos',
    title: 'Suplementos y etiquetado',
    task: 'Suplementos',
    client: 'GNC',
    risk: 'importante',
    period: '01–10 nov',
    format: 'Ejecutivo',
    news: 1,
    generated: '10 nov, 11:05',
    responsible: 'Alejandra Mota',
    authorizer: 'Alejandra Mota',
    sentAt: '10 nov, 18:00',
    status: 'fallido',
    runs: [{ at: '10 nov, 11:05', outcome: 'fallas' }],
    sourcesRead: '2 fuentes · una corrida no leyó COFEPRIS',
    topics: 'suplementos y etiquetado',
    delivery: 'El envío de las 18:00 falló.',
    findings: [
      {
        id: 'suplemento',
        title: 'Aviso sobre suplementos alimenticios',
        detail: 'Un comunicado pide declarar el contenido en la etiqueta.',
        source: 'Diario Oficial de la Federación',
        date: '9 nov 2026',
        link: 'https://www.dof.gob.mx/ejemplo-suplemento',
        category: 'importante',
        nuevo: true,
        included: true,
        example: false,
        meaning:
          'GNC vende suplementos alimenticios. Declarar el contenido en la etiqueta le toca a esos productos.',
      },
    ],
    trace: [
      {
        at: '10 nov 2026, 11:05',
        who: 'NORMA',
        change: 'generó el PDF.',
      },
      {
        at: '10 nov 2026, 18:00',
        who: 'Alejandra Mota',
        change: 'autorizó el envío.',
      },
      {
        at: '10 nov 2026, 18:00',
        who: 'El correo',
        change: 'no salió.',
      },
    ],
  },
]

function copyReport(report: ExampleReport): ExampleReport {
  return {
    ...report,
    runs: report.runs.map((run) => ({ ...run })),
    findings: report.findings.map((finding) => ({ ...finding })),
    trace: report.trace.map((entry) => ({ ...entry })),
  }
}

let reports = seed.map(copyReport)
const listeners = new Set<() => void>()

function emit() {
  listeners.forEach((listener) => listener())
}

export function subscribeReports(listener: () => void) {
  listeners.add(listener)
  return () => listeners.delete(listener)
}

export function getReports() {
  return reports
}

export function useExampleReports() {
  return useSyncExternalStore(subscribeReports, getReports, getReports)
}

const statusLabel: Record<ReportStatus, string> = {
  espera: 'Por autorizar',
  programado: 'Programado',
  enviado: 'Enviado',
  fallido: 'Envío fallido',
}

export function reportStatusLabel(status: ReportStatus) {
  return statusLabel[status]
}

const riskLabel: Record<ReportRisk, string> = {
  critico: 'Crítico',
  importante: 'Importante',
  posible: 'Posible',
}

export function reportRiskLabel(risk: ReportRisk) {
  return riskLabel[risk]
}

function patchReport(id: string, next: (report: ExampleReport) => ExampleReport) {
  reports = reports.map((report) => (report.id === id ? next(copyReport(report)) : report))
  emit()
}

/** Solo el que espera pasa a enviado. */
export function authorizeReport(id: string) {
  const current = reports.find((report) => report.id === id)
  if (!current || current.status !== 'espera') return
  patchReport(id, (report) => ({
    ...report,
    status: 'enviado',
    authorizer: 'Alejandra Mota',
    sentAt: '14 nov, 14:10',
    trace: [
      ...report.trace,
      {
        at: '14 nov 2026, 14:10',
        who: 'Alejandra Mota',
        change: 'autorizó el envío.',
      },
      {
        at: '14 nov 2026, 14:10',
        who: 'El correo',
        change: 'salió.',
      },
    ],
  }))
}

/** Solo mientras espera se cambia la clasificación. */
export function setFindingCategory(
  reportId: string,
  findingId: string,
  category: FindingCategory,
) {
  const current = reports.find((report) => report.id === reportId)
  if (!current || current.status !== 'espera') return
  patchReport(reportId, (report) => ({
    ...report,
    findings: report.findings.map((finding) =>
      finding.id === findingId ? { ...finding, category } : finding,
    ),
  }))
}

/** Deja una versión nueva del texto y la marca como ejemplo. No consulta nada. */
export function askFindingExample(reportId: string, findingId: string) {
  patchReport(reportId, (report) => ({
    ...report,
    findings: report.findings.map((finding) => {
      if (finding.id !== findingId || finding.example) return finding
      return {
        ...finding,
        example: true,
        detail: `${finding.detail} Versión de ejemplo: el texto se reescribió solo para mostrar cómo quedaría.`,
      }
    }),
  }))
}

/** Solo mientras espera se puede incluir o sacar un hallazgo. */
export function setFindingsIncluded(reportId: string, findingIds: string[], included: boolean) {
  const current = reports.find((report) => report.id === reportId)
  if (!current || current.status !== 'espera') return
  const ids = new Set(findingIds)
  const changed = current.findings.filter(
    (finding) => ids.has(finding.id) && finding.included !== included,
  )
  if (!changed.length) return
  patchReport(reportId, (report) => ({
    ...report,
    findings: report.findings.map((finding) =>
      ids.has(finding.id) ? { ...finding, included } : finding,
    ),
    trace: [
      ...report.trace,
      ...changed.map((finding) => ({
        at: '14 nov 2026, 14:15',
        who: 'Alejandra Mota',
        change: included
          ? `volvió a incluir el hallazgo ${finding.title}.`
          : `sacó el hallazgo ${finding.title}.`,
      })),
    ],
  }))
}

/** Solo el envío fallido se reintenta. */
export function retryReport(id: string) {
  const current = reports.find((report) => report.id === id)
  if (!current || current.status !== 'fallido') return
  patchReport(id, (report) => ({
    ...report,
    status: 'enviado',
    sentAt: '14 nov, 14:20',
    trace: [
      ...report.trace,
      {
        at: '14 nov 2026, 14:20',
        who: 'Alejandra Mota',
        change: 'reintentó el envío.',
      },
      {
        at: '14 nov 2026, 14:20',
        who: 'El correo',
        change: 'salió.',
      },
    ],
  }))
}
