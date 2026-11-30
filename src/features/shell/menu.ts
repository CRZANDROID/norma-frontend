import type { MenuIconName } from '@/features/shell/menu-icon'

export type MenuItem = {
  id: string
  label: string
  icon: MenuIconName
}

export const primaryMenu: MenuItem[] = [
  { id: 'agentes', label: 'Agentes', icon: 'agente' },
  { id: 'reportes', label: 'Reportes', icon: 'informes' },
  { id: 'clientes', label: 'Clientes', icon: 'clientes' },
  { id: 'fuentes', label: 'Fuentes', icon: 'fuentes' },
]

export const accountMenu: MenuItem[] = [
  { id: 'config', label: 'Configuración', icon: 'ajustes' },
]
