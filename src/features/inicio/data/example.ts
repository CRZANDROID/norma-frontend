import type { MenuIconName } from '@/features/shell'

export type ExampleSession = {
  name: string
  givenName: string
  role: string
  initials: string
}

export const exampleSession: ExampleSession = {
  name: 'Alejandra Mota',
  givenName: 'Alejandra',
  role: 'Especialista en Regulación Sanitaria',
  initials: 'AM',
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
      'Defines qué buscar, en qué fuentes y cuándo se arma el reporte.',
    to: '/tareas',
  },
  {
    id: 'reportes',
    title: 'Reportes',
    icon: 'informes',
    description: 'Ves los hallazgos, descargas el PDF y lo envías.',
    to: '/reportes',
  },
  {
    id: 'clientes',
    title: 'Clientes',
    icon: 'clientes',
    description:
      'Das de alta la empresa, sus contactos y el horario de búsqueda.',
    to: '/clientes',
  },
  {
    id: 'fuentes',
    title: 'Fuentes',
    icon: 'fuentes',
    description:
      'Registras las páginas y los documentos que el agente lee.',
    to: '/fuentes',
  },
]
