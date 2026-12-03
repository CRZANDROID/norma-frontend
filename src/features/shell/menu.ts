import type { MenuIconName } from '@/features/shell/menu-icon'

export type MenuItem = {
  id: string
  label: string
  icon: MenuIconName
  to?: string
}

export const primaryMenu: MenuItem[] = [
  { id: 'agentes', label: 'Tareas', icon: 'agente', to: '/tareas' },
  { id: 'reportes', label: 'Reportes', icon: 'informes', to: '/reportes' },
  { id: 'clientes', label: 'Clientes', icon: 'clientes', to: '/clientes' },
  { id: 'fuentes', label: 'Fuentes', icon: 'fuentes', to: '/fuentes' },
]

export const accountMenu: MenuItem[] = [
  { id: 'config', label: 'Configuración', icon: 'ajustes', to: '/configuracion' },
]
