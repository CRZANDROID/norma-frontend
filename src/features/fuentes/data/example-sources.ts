export type SourceKind = 'web' | 'pdf' | 'word' | 'youtube' | 'redes' | 'video' | 'audio'

export type SourceRead = 'lee' | 'fallas' | 'no'

export type ExampleSource = {
  id: string
  name: string
  kind: SourceKind
  scope: string
  usedBy: number
  when: string
  read: SourceRead
  link?: string
}

export const sourceKindLabel: Record<SourceKind, string> = {
  web: 'Página web',
  pdf: 'PDF',
  word: 'Word',
  youtube: 'YouTube',
  redes: 'Redes',
  video: 'Video',
  audio: 'Audio',
}

export const sourceReadLabel: Record<SourceRead, string> = {
  lee: 'Leyendo bien',
  fallas: 'Con fallas',
  no: 'Todavía no se lee',
}

/** Web, PDF y Word se leen. El resto se muestra y todavía no. */
export function sourceIsRead(kind: SourceKind) {
  return kind === 'web' || kind === 'pdf' || kind === 'word'
}

export const exampleSources: ExampleSource[] = [
  {
    id: 'dof',
    name: 'Diario Oficial de la Federación',
    kind: 'web',
    scope: 'Federal',
    usedBy: 3,
    when: '12 nov, 10:03',
    read: 'lee',
    link: 'https://www.dof.gob.mx',
  },
  {
    id: 'gaceta',
    name: 'Gaceta Parlamentaria, Cámara de Diputados',
    kind: 'web',
    scope: 'Federal',
    usedBy: 2,
    when: '12 nov, 10:03',
    read: 'lee',
    link: 'https://www.gaceta.diputados.gob.mx',
  },
  {
    id: 'senado',
    name: 'Sitio del Senado',
    kind: 'web',
    scope: 'Federal',
    usedBy: 1,
    when: '10 nov, 09:40',
    read: 'fallas',
    link: 'https://www.senado.gob.mx',
  },
  {
    id: 'doc-coca',
    name: 'Criterios internos de etiquetado Coca-Cola 2026.pdf',
    kind: 'pdf',
    scope: 'Documento propio',
    usedBy: 1,
    when: 'Vigente hasta 10 dic 2026',
    read: 'lee',
  },
  {
    id: 'doc-gnc',
    name: 'Lineamientos de publicidad de suplementos GNC.docx',
    kind: 'word',
    scope: 'Documento propio',
    usedBy: 1,
    when: 'Vigente hasta 31 dic 2026',
    read: 'lee',
  },
  {
    id: 'yt-salud',
    name: 'Canal de la Comisión de Salud',
    kind: 'youtube',
    scope: 'Federal',
    usedBy: 0,
    when: 'Sin lectura',
    read: 'no',
    link: 'https://www.youtube.com/@comision-salud',
  },
  {
    id: 'red-x',
    name: 'Cuenta de la Cámara en X',
    kind: 'redes',
    scope: 'Federal',
    usedBy: 0,
    when: 'Sin lectura',
    read: 'no',
    link: 'https://x.com/camara',
  },
  {
    id: 'video-sesion',
    name: 'Sesión de comisión, archivo de video',
    kind: 'video',
    scope: 'Jalisco',
    usedBy: 0,
    when: 'Sin lectura',
    read: 'no',
  },
  {
    id: 'audio-foro',
    name: 'Foro de etiquetado, audio',
    kind: 'audio',
    scope: 'Federal',
    usedBy: 0,
    when: 'Sin lectura',
    read: 'no',
  },
]

export const sourceFilters = [
  { id: 'todas', label: 'Todas' },
  { id: 'web', label: 'Web' },
  { id: 'pdf', label: 'PDF' },
  { id: 'word', label: 'Word' },
  { id: 'youtube', label: 'YouTube' },
  { id: 'redes', label: 'Redes' },
  { id: 'video', label: 'Video' },
  { id: 'audio', label: 'Audio' },
] as const
