import { getClients } from '@/features/clients/rework/data/example-clients'

export type TaskStatus = 'curso' | 'listo'

export type ExampleFinding = {
  title: string
  detail: string
}

export type TaskRound = {
  at: string
  outcome: 'bien' | 'fallas' | 'no' | 'curso'
  searched: string
  found: string
  failed?: string
}

export type ExampleTask = {
  theme: string
  name: string
  client: string
  pdfTitle: string
  objective: string
  reportDays: string[]
  reportHour: string
  period: 'anio' | 'mes' | 'hoy' | 'rango' | 'historia'
  periodYear: string
  periodMonth: string
  periodFrom: string
  periodTo: string
  words: string[]
  topics: string[]
  sourceIds: string[]
  format: 'ejecutivo' | 'detallado' | 'corto'
  requiresAuth: boolean
  directedTo: string
  clientRecipients: string[]
  analystRecipients: string[]
  status: TaskStatus
  active: boolean
  archived: boolean
  findings: ExampleFinding[]
  rounds: TaskRound[]
}

export const taskSources = [
  { id: 'dof', name: 'Diario Oficial de la Federación' },
  { id: 'gaceta', name: 'Gaceta Parlamentaria, Cámara de Diputados' },
  { id: 'cofepris', name: 'COFEPRIS, comunicados y guías' },
  { id: 'jal', name: 'Iniciativas del Congreso de Jalisco' },
] as const

export const allTaskSourceIds = taskSources.map((source) => source.id)

/** Fuentes y horario de búsqueda de cada cliente de ejemplo. El horario no se edita en la tarea. */
export const taskClients = [
  {
    name: 'Coca-Cola México',
    sourceIds: ['dof', 'gaceta', 'cofepris', 'jal'],
    days: [true, false, true, false, true, false, false],
    hour: '10:00',
  },
  {
    name: 'Mercado Libre',
    sourceIds: ['dof', 'cofepris'],
    days: [true, true, true, true, true, false, false],
    hour: '07:00',
  },
  {
    name: 'GNC',
    sourceIds: ['dof', 'cofepris'],
    days: [false, true, false, true, false, false, false],
    hour: '08:00',
  },
]

const searchWeekIds = ['lun', 'mar', 'mie', 'jue', 'vie', 'sab', 'dom']

export function taskClientByName(name: string) {
  const fallback = taskClients.find((client) => client.name === name) ?? taskClients[0]
  const saved = getClients().find((client) => client.name === name)
  if (!saved) return fallback
  return {
    name: saved.name,
    sourceIds: saved.sourceIds.length ? saved.sourceIds : fallback.sourceIds,
    days: searchWeekIds.map((id) => (saved.searchDays ?? []).includes(id)),
    hour: saved.searchHour || fallback.hour,
  }
}

export const taskAnalysts = [
  'Alejandra Mota',
  'Ricardo Ibarra',
  'Esteban Nuñez',
  'Silvia Rojas',
]

export const taskRecipients = [
  {
    id: 'mariana',
    name: 'Mariana Treviño',
    role: 'Directora de Asuntos Regulatorios',
  },
  { id: 'jorge', name: 'Jorge Salinas', role: 'Gerente Legal' },
] as const

export const exampleTasks: ExampleTask[] = [
  {
    theme: 'etiquetado',
    name: 'Etiquetado frontal',
    client: 'Coca-Cola México',
    pdfTitle: 'Riesgo regulatorio · etiquetado frontal',
    objective:
      'Enterarse a tiempo de las normas que obliguen a cambiar el etiquetado de las bebidas.',
    reportDays: ['vie'],
    reportHour: '18:00',
    period: 'anio',
    periodYear: '2026',
    periodMonth: '11',
    periodFrom: '',
    periodTo: '',
    words: ['NOM-051', 'sello', 'azúcares'],
    topics: ['etiquetado', 'bebidas'],
    sourceIds: ['dof', 'gaceta', 'cofepris', 'jal'],
    format: 'ejecutivo',
    requiresAuth: true,
    directedTo: 'Mariana Treviño',
    clientRecipients: ['Mariana Treviño', 'Jorge Salinas'],
    analystRecipients: ['Alejandra Mota', 'Ricardo Ibarra'],
    status: 'curso',
    active: true,
    archived: false,
    rounds: [
      {
        at: '12 nov 2026, 10:15',
        outcome: 'curso',
        searched:
          'Buscó avisos de etiquetado frontal en el Diario Oficial, la Gaceta, COFEPRIS y el Congreso de Jalisco.',
        found:
          'Encontró un acuerdo que pide el sello de azúcares y una iniciativa para agrandar ese sello.',
        failed:
          'COFEPRIS no entregó el texto completo. El Congreso de Jalisco no abrió.',
      },
      {
        at: '10 nov 2026, 10:00',
        outcome: 'bien',
        searched:
          'Buscó los mismos avisos de etiquetado en el Diario Oficial, la Gaceta, COFEPRIS y el Congreso de Jalisco.',
        found: 'Encontró dos avisos de etiquetado. Las cuatro fuentes abrieron.',
      },
    ],
    findings: [
      {
        title: 'Advertencia de azúcares en la cara principal',
        detail: 'El Diario Oficial publica el acuerdo que exige el sello en bebidas con azúcares añadidos.',
      },
      {
        title: 'Iniciativa para ampliar el sello',
        detail: 'La Gaceta trae una propuesta que agranda el espacio del etiquetado frontal.',
      },
    ],
  },
  {
    theme: 'impuestos',
    name: 'Impuestos a bebidas',
    client: 'Coca-Cola México',
    pdfTitle: 'Riesgo regulatorio · impuestos a bebidas',
    objective:
      'Saber si cambia la cuota o la base del impuesto a las bebidas saborizadas.',
    reportDays: ['lun', 'jue'],
    reportHour: '09:00',
    period: 'mes',
    periodYear: '2026',
    periodMonth: '11',
    periodFrom: '',
    periodTo: '',
    words: ['IEPS', 'cuota', 'litro'],
    topics: ['impuestos', 'bebidas saborizadas'],
    sourceIds: [...allTaskSourceIds],
    format: 'detallado',
    requiresAuth: false,
    directedTo: 'Mariana Treviño',
    clientRecipients: ['Mariana Treviño'],
    analystRecipients: ['Alejandra Mota'],
    status: 'listo',
    active: true,
    archived: false,
    rounds: [
      {
        at: '11 nov 2026, 09:00',
        outcome: 'bien',
        searched:
          'Buscó cambios al impuesto de las bebidas saborizadas en el Diario Oficial, la Gaceta, COFEPRIS y el Congreso de Jalisco.',
        found:
          'Encontró la propuesta de cambiar la cuota por litro. Las cuatro fuentes abrieron.',
      },
    ],
    findings: [
      {
        title: 'Cuota del IEPS a bebidas saborizadas',
        detail: 'El paquete económico propone ajustar la cuota por litro.',
      },
    ],
  },
]

export function taskStatusLabel(status: TaskStatus) {
  return status === 'curso' ? 'En curso' : 'Listo'
}

/** Un solo horario de búsqueda para las tareas de Coca-Cola. No hay uno por tema. */
export const exampleSearch = {
  client: 'Coca-Cola México',
  days: [
    { label: 'L', name: 'lunes', on: true },
    { label: 'M', name: 'martes', on: false },
    { label: 'M', name: 'miércoles', on: true },
    { label: 'J', name: 'jueves', on: false },
    { label: 'V', name: 'viernes', on: true },
    { label: 'S', name: 'sábado', on: false },
    { label: 'D', name: 'domingo', on: false },
  ],
  hour: '10:00',
  sources: [
    'Diario Oficial de la Federación',
    'Gaceta Parlamentaria, Cámara de Diputados',
    'COFEPRIS, comunicados y guías',
    'Iniciativas del Congreso de Jalisco',
  ],
  lastRound: {
    at: '12 nov 2026, 10:15',
    read: 3,
    total: 4,
    result: 'Recorrió 3 de 4 fuentes. Jalisco no respondió; las demás dejaron texto.',
  },
  steps: [
    {
      source: 'Diario Oficial de la Federación',
      found: 'Encontró un acuerdo de etiquetado frontal.',
    },
    {
      source: 'Gaceta Parlamentaria, Cámara de Diputados',
      found: 'Encontró una iniciativa sobre impuestos a bebidas.',
    },
    {
      source: 'COFEPRIS, comunicados y guías',
      found: 'Encontró un comunicado de publicidad.',
      error: 'El sitio respondió incompleto.',
    },
    {
      source: 'Iniciativas del Congreso de Jalisco',
      found: 'No dejó texto utilizable.',
      error: 'Sin conexión durante la lectura.',
    },
  ],
}
