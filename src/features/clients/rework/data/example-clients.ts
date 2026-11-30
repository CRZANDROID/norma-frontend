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
  giro: string
  legalName: string
  rfc: string
  taxRegime: string
  postalCode: string
  address: string
  principal: number
  contacts: ExampleContact[]
  activeAgents: number
  totalAgents: number
  automatic: boolean
  sourceIds: string[]
  encargos: string[]
}

export const exampleSources = [
  { id: 'dof', name: 'Diario Oficial de la Federación' },
  { id: 'gaceta', name: 'Gaceta Parlamentaria, Cámara de Diputados' },
  { id: 'senado', name: 'Gaceta del Senado' },
  { id: 'cofepris', name: 'COFEPRIS, comunicados y guías' },
  { id: 'conamer', name: 'CONAMER, anteproyectos' },
  { id: 'jal', name: 'Iniciativas del Congreso de Jalisco' },
] as const

export const taxRegimes = [
  ['601', '601 · General de Ley Personas Morales'],
  ['603', '603 · Personas Morales con Fines no Lucrativos'],
  ['612', '612 · Personas Físicas con Actividades Empresariales'],
  ['626', '626 · Régimen Simplificado de Confianza'],
] as const

const seed: ExampleClient[] = [
  {
    key: 'coca',
    name: 'Coca-Cola México',
    slug: 'coca-cola-mexico',
    giro: 'Bebidas no alcohólicas. Cobertura federal y 32 estados.',
    legalName: 'Coca-Cola México, S. de R.L. de C.V. (ejemplo)',
    rfc: 'CCM000101AB1',
    taxRegime: '601',
    postalCode: '11000',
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
    activeAgents: 2,
    totalAgents: 3,
    automatic: false,
    sourceIds: ['dof', 'gaceta', 'cofepris', 'jal'],
    encargos: [
      'Etiquetado y bebidas azucaradas',
      'Impuestos IEPS, Paquete Económico 2027',
      'Venta en escuelas',
    ],
  },
  {
    key: 'meli',
    name: 'Mercado Libre',
    slug: 'mercado-libre',
    giro: 'Comercio electrónico. Venta de productos de salud y cuidado personal.',
    legalName: 'Mercado Libre México, S. de R.L. de C.V. (ejemplo)',
    rfc: 'MLM000101CD2',
    taxRegime: '601',
    postalCode: '06600',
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
    activeAgents: 2,
    totalAgents: 2,
    automatic: false,
    sourceIds: ['dof', 'cofepris'],
    encargos: [
      'Venta en línea de medicamentos',
      'Publicidad de productos de salud',
    ],
  },
  {
    key: 'gnc',
    name: 'GNC',
    slug: 'gnc',
    giro: 'Suplementos alimenticios y productos de nutrición.',
    legalName: 'GNC México, S.A. de C.V. (ejemplo)',
    rfc: 'GME000101EF3',
    taxRegime: '601',
    postalCode: '03100',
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
    activeAgents: 2,
    totalAgents: 2,
    automatic: false,
    sourceIds: ['dof', 'cofepris'],
    encargos: [
      'Suplementos alimenticios, COFEPRIS',
      'Etiquetado de suplementos NOM-051',
    ],
  },
]

function copyClient(client: ExampleClient): ExampleClient {
  return {
    ...client,
    sourceIds: [...client.sourceIds],
    encargos: [...client.encargos],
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
    giro: '',
    legalName: '',
    rfc: '',
    taxRegime: '601',
    postalCode: '',
    address: '',
    principal: 0,
    contacts: [{ name: '', role: '', phone: '', email: '' }],
    activeAgents: 0,
    totalAgents: 0,
    automatic: false,
    sourceIds: [],
    encargos: [],
  }
}
