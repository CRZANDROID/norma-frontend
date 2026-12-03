import { useSyncExternalStore } from 'react'

export type ReportStatus = 'espera' | 'enviado'

export type ExampleFinding = {
  title: string
  detail: string
  source: string
  date: string
  link: string
}

export type ExampleReport = {
  id: string
  task: string
  client: string
  period: string
  format: string
  status: ReportStatus
  findings: ExampleFinding[]
}

const seed: ExampleReport[] = [
  {
    id: 'etiquetado',
    task: 'Etiquetado frontal',
    client: 'Coca-Cola México',
    period: 'Desde hace un año',
    format: 'Ejecutivo',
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
  },
  {
    id: 'impuestos',
    task: 'Impuestos a bebidas',
    client: 'Coca-Cola México',
    period: 'Desde hace un mes',
    format: 'Detallado',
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
  },
]

let reports = seed.map((report) => ({
  ...report,
  findings: report.findings.map((finding) => ({ ...finding })),
}))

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

export function reportStatusLabel(status: ReportStatus) {
  return status === 'espera' ? 'Espera autorización' : 'Enviado'
}

/** Solo el que espera pasa a enviado. El que ya se envió se queda igual. */
export function authorizeReport(id: string) {
  const current = reports.find((report) => report.id === id)
  if (!current || current.status !== 'espera') return
  reports = reports.map((report) =>
    report.id === id ? { ...report, status: 'enviado' as const } : report,
  )
  emit()
}
