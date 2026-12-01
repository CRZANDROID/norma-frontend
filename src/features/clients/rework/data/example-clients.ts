import { useSyncExternalStore } from 'react'

export type ExampleContact = {
  name: string
  role: string
  phone: string
  email: string
}

export type ExampleClient = {
  key: string
  name: string
  slug: string
  email: string
  phone: string
  giro: string
  legalName: string
  rfc: string
  taxRegime: string
  postalCode: string
  cfdi: string
  address: string
  principal: number
  contacts: ExampleContact[]
  automatic: boolean
  sourceIds: string[]
  tasks: string[]
}

export type ExampleTrace = {
  at: string
  source: string
  found: string
  status: 'ok' | 'al' | 'er'
  error?: string
}

export const exampleTrace: Record<string, ExampleTrace[]> = {
  coca: [
    {
      at: '12 nov 2026, 10:02',
      source: 'Diario Oficial de la Federación',
      found: 'Encontró un acuerdo de etiquetado frontal.',
      status: 'ok',
    },
    {
      at: '12 nov 2026, 10:04',
      source: 'Gaceta Parlamentaria, Cámara de Diputados',
      found: 'Encontró una iniciativa sobre impuestos a bebidas.',
      status: 'ok',
    },
    {
      at: '12 nov 2026, 10:08',
      source: 'COFEPRIS, comunicados y guías',
      found: 'Encontró un comunicado de publicidad.',
      status: 'al',
      error: 'El sitio respondió incompleto; se usaron las páginas que sí cargaron.',
    },
    {
      at: '12 nov 2026, 10:15',
      source: 'Iniciativas del Congreso de Jalisco',
      found: 'No dejó texto utilizable.',
      status: 'er',
      error: 'Sin conexión durante la lectura; se reintentará en el siguiente horario.',
    },
  ],
  meli: [
    {
      at: '12 nov 2026, 10:02',
      source: 'Diario Oficial de la Federación',
      found: 'Encontró lineamientos de venta en línea.',
      status: 'ok',
    },
    {
      at: '12 nov 2026, 10:08',
      source: 'COFEPRIS, comunicados y guías',
      found: 'Encontró una guía de productos de salud.',
      status: 'al',
      error: 'Parte de los PDF no traía texto.',
    },
  ],
  gnc: [
    {
      at: '12 nov 2026, 10:02',
      source: 'Diario Oficial de la Federación',
      found: 'Encontró reglas de etiquetado de suplementos.',
      status: 'ok',
    },
    {
      at: '12 nov 2026, 10:08',
      source: 'COFEPRIS, comunicados y guías',
      found: 'Encontró un aviso de retiro de producto.',
      status: 'ok',
    },
  ],
}

export const exampleSources = [
  { id: 'dof', name: 'Diario Oficial de la Federación' },
  { id: 'gaceta', name: 'Gaceta Parlamentaria, Cámara de Diputados' },
  { id: 'senado', name: 'Gaceta del Senado' },
  { id: 'cofepris', name: 'COFEPRIS, comunicados y guías' },
  { id: 'conamer', name: 'CONAMER, anteproyectos' },
  { id: 'jal', name: 'Iniciativas del Congreso de Jalisco' },
] as const

const seed: ExampleClient[] = [
  {
    key: 'coca',
    name: 'Coca-Cola México',
    slug: 'coca-cola-mexico',
    email: 'mtrevino@cliente-ejemplo.mx',
    phone: '+52 81 8151 1400',
    giro: 'Bebidas no alcohólicas. Cobertura federal y 32 estados.',
    legalName: 'Coca-Cola México, S. de R.L. de C.V. (ejemplo)',
    rfc: 'CCM000101AB1',
    taxRegime: '601',
    postalCode: '11000',
    cfdi: 'G03',
    address:
      'Calle de Ejemplo 100, Lomas de Chapultepec, Miguel Hidalgo, Ciudad de México',
    principal: 0,
    contacts: [
      {
        name: 'Mariana Treviño',
        role: 'Directora de Asuntos Regulatorios',
        phone: '+52 81 8151 1400',
        email: 'mtrevino@cliente-ejemplo.mx',
      },
      {
        name: 'Jorge Salinas',
        role: 'Gerente Legal',
        phone: '+52 81 8151 1422',
        email: 'jsalinas@cliente-ejemplo.mx',
      },
    ],
    automatic: false,
    sourceIds: ['dof', 'gaceta', 'cofepris', 'jal'],
    tasks: ['etiquetado', 'impuestos', 'publicidad'],
  },
  {
    key: 'meli',
    name: 'Mercado Libre',
    slug: 'mercado-libre',
    email: 'dortega@cliente-ejemplo.mx',
    phone: '+52 55 4737 2900',
    giro: 'Comercio electrónico. Venta de productos de salud y cuidado personal.',
    legalName: 'Mercado Libre México, S. de R.L. de C.V. (ejemplo)',
    rfc: 'MLM000101CD2',
    taxRegime: '601',
    postalCode: '06600',
    cfdi: 'G03',
    address: 'Avenida de Ejemplo 200, Juárez, Cuauhtémoc, Ciudad de México',
    principal: 0,
    contacts: [
      {
        name: 'Daniela Ortega',
        role: 'Líder de Cumplimiento',
        phone: '+52 55 4737 2900',
        email: 'dortega@cliente-ejemplo.mx',
      },
    ],
    automatic: false,
    sourceIds: ['dof', 'cofepris'],
    tasks: ['comercio electrónico', 'publicidad'],
  },
  {
    key: 'gnc',
    name: 'GNC',
    slug: 'gnc',
    email: 'pherrera@cliente-ejemplo.mx',
    phone: '+52 55 5093 1100',
    giro: 'Suplementos alimenticios y productos de nutrición.',
    legalName: 'GNC México, S.A. de C.V. (ejemplo)',
    rfc: 'GME000101EF3',
    taxRegime: '601',
    postalCode: '03100',
    cfdi: 'G03',
    address: 'Calle de Ejemplo 300, Del Valle, Benito Juárez, Ciudad de México',
    principal: 0,
    contacts: [
      {
        name: 'Paulina Herrera',
        role: 'Coordinadora de Calidad',
        phone: '+52 55 5093 1100',
        email: 'pherrera@cliente-ejemplo.mx',
      },
    ],
    automatic: false,
    sourceIds: ['dof', 'cofepris'],
    tasks: ['etiquetado', 'suplementos'],
  },
]

function copyClient(client: ExampleClient): ExampleClient {
  return {
    ...client,
    sourceIds: [...client.sourceIds],
    tasks: [...client.tasks],
    contacts: client.contacts.map((contact) => ({ ...contact })),
  }
}

let clients = seed.map(copyClient)
const listeners = new Set<() => void>()

function emit() {
  listeners.forEach((listener) => listener())
}

export function subscribeClients(listener: () => void) {
  listeners.add(listener)
  return () => listeners.delete(listener)
}

export function getClients() {
  return clients
}

export function useExampleClients() {
  return useSyncExternalStore(subscribeClients, getClients, getClients)
}

export function getExampleClient(key: string) {
  return clients.find((client) => client.key === key)
}

export function saveExampleClient(client: ExampleClient) {
  const next = copyClient(client)
  const index = clients.findIndex((item) => item.key === next.key)
  clients =
    index === -1
      ? [...clients, next]
      : clients.map((item) => (item.key === next.key ? next : item))
  emit()
}

export function blankClient(): ExampleClient {
  return {
    key: `c${Date.now()}`,
    name: '',
    slug: '',
    email: '',
    phone: '',
    giro: '',
    legalName: '',
    rfc: '',
    taxRegime: '601',
    postalCode: '',
    cfdi: '',
    address: '',
    principal: 0,
    contacts: [{ name: '', role: '', phone: '', email: '' }],
    automatic: false,
    sourceIds: [],
    tasks: [],
  }
}
