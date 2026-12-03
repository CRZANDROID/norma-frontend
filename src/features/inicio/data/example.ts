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
    description: 'Qué buscar y cuándo armar el reporte.',
    to: '/tareas',
  },
  {
    id: 'reportes',
    title: 'Reportes',
    icon: 'informes',
    description: 'Ver, descargar y enviar.',
    to: '/reportes',
  },
  {
    id: 'clientes',
    title: 'Clientes',
    icon: 'clientes',
    description: 'La empresa, sus contactos y su horario.',
    to: '/clientes',
  },
  {
    id: 'fuentes',
    title: 'Fuentes',
    icon: 'fuentes',
    description: 'Páginas y documentos que se leen.',
    to: '/fuentes',
  },
]
