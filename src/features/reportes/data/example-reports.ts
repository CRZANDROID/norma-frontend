import { useSyncExternalStore } from 'react'

export type ReportStatus = 'espera' | 'programado' | 'enviado' | 'fallido'

export type ReportRisk = 'critico' | 'importante' | 'posible'

export type ExampleFinding = {
  title: string
  detail: string
  source: string
  date: string
  link: string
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
    findings: [
      {
        title: 'Advertencia de azúcares en la cara principal',
        detail:
          'El Diario Oficial publica el acuerdo que exige el sello en bebidas con azúcares añadidos.',
        source: 'Diario Oficial de la Federación',
        date: '12 nov 2026',
        link: 'https://www.dof.gob.mx/ejemplo-sello',
      },
      {
        title: 'Iniciativa para ampliar el sello',
        detail: 'La Gaceta trae una propuesta que agranda el espacio del etiquetado frontal.',
        source: 'Gaceta Parlamentaria, Cámara de Diputados',
        date: '10 nov 2026',
        link: 'https://www.gaceta.diputados.gob.mx/ejemplo-sello',
      },
    ],
    trace: [
      {
        at: '12 nov 2026, 10:18',
        who: 'NORMA',
        change: 'armó el reporte con dos hallazgos.',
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
    news: 0,
    generated: '11 nov, 09:12',
    responsible: 'Alejandra Mota',
    authorizer: 'Alejandra Mota',
    sentAt: '11 nov, 18:00',
    status: 'enviado',
    findings: [
      {
        title: 'Cuota del IEPS a bebidas saborizadas',
        detail: 'El paquete económico propone ajustar la cuota por litro.',
        source: 'Diario Oficial de la Federación',
        date: '11 nov 2026',
        link: 'https://www.dof.gob.mx/ejemplo-ieps',
      },
    ],
    trace: [
      {
        at: '11 nov 2026, 09:12',
        who: 'NORMA',
        change: 'armó el reporte.',
      },
      {
        at: '11 nov 2026, 18:00',
        who: 'Alejandra Mota',
        change: 'lo autorizó y se envió.',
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
    findings: [
      {
        title: 'Consulta sobre publicidad en marketplaces',
        detail: 'La autoridad pide comentarios sobre avisos de productos de salud.',
        source: 'COFEPRIS, comunicados y guías',
        date: '6 nov 2026',
        link: 'https://www.gob.mx/cofepris/ejemplo-marketplace',
      },
    ],
    trace: [
      {
        at: '7 nov 2026, 08:40',
        who: 'NORMA',
        change: 'armó el reporte.',
      },
      {
        at: '7 nov 2026, 12:10',
        who: 'Ricardo Ibarra',
        change: 'lo autorizó para el 16 nov a las 09:00.',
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
    news: 0,
    generated: '10 nov, 11:05',
    responsible: 'Alejandra Mota',
    authorizer: 'Alejandra Mota',
    sentAt: '10 nov, 18:00',
    status: 'fallido',
    findings: [
      {
        title: 'Aviso sobre suplementos alimenticios',
        detail: 'Un comunicado pide declarar el contenido en la etiqueta.',
        source: 'Diario Oficial de la Federación',
        date: '9 nov 2026',
        link: 'https://www.dof.gob.mx/ejemplo-suplemento',
      },
    ],
    trace: [
      {
        at: '10 nov 2026, 11:05',
        who: 'NORMA',
        change: 'armó el reporte.',
      },
      {
        at: '10 nov 2026, 18:00',
        who: 'Alejandra Mota',
        change: 'lo autorizó, pero el envío falló.',
      },
    ],
  },
]

function copyReport(report: ExampleReport): ExampleReport {
  return {
    ...report,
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
        change: 'lo autorizó y se envió.',
      },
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
        change: 'reintentó el envío y salió.',
      },
    ],
  }))
}
