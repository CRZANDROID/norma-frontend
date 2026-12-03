import type { MenuIconName } from '@/features/shell'

export type ExampleSession = {
  name: string
  givenName: string
  role: string
  initials: string
  clock: string
}

export const exampleSession: ExampleSession = {
  name: 'Alejandra Mota',
  givenName: 'Alejandra',
  role: 'Especialista en Regulación Sanitaria',
  initials: 'AM',
  clock: '14 nov 2026, 2:10 p.m.',
}

export type HomeModule = {
  id: string
  title: string
  description: string
  icon: MenuIconName
  to?: string
}

export const homeModules: HomeModule[] = [
  {
    id: 'agentes',
    title: 'Tareas',
    icon: 'agente',
    description:
      'Catálogo de agentes investigadores: qué buscan, en qué fuentes y periodo, cuándo corren y si están activos.',
    to: '/tareas',
  },
  {
    id: 'reportes',
    title: 'Reportes',
    icon: 'informes',
    description:
      'Revisa, autoriza y envía lo que arman los agentes, con la trazabilidad de cada paso.',
    to: '/reportes',
  },
  {
    id: 'clientes',
    title: 'Clientes',
    icon: 'clientes',
    description:
      'Las empresas que atiende la consultora y quiénes reciben sus reportes.',
    to: '/clientes',
  },
  {
    id: 'fuentes',
    title: 'Fuentes',
    icon: 'fuentes',
    description:
      'Páginas web, documentos y canales de YouTube que leen los agentes.',
    to: '/fuentes',
  },
]
