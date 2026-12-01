export type TaskStatus = 'curso' | 'listo'

export type ExampleFinding = {
  title: string
  detail: string
}

export type ExampleTask = {
  theme: string
  client: string
  instructions: string
  status: TaskStatus
  findings: ExampleFinding[]
}

export const exampleTasks: ExampleTask[] = [
  {
    theme: 'etiquetado',
    client: 'Coca-Cola México',
    instructions:
      'Vigilar cambios de etiquetado frontal en bebidas: normas, iniciativas y comunicados que obliguen a declarar azúcares o advertencias.',
    status: 'curso',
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
    client: 'Coca-Cola México',
    instructions:
      'Vigilar cambios de impuestos a bebidas saborizadas en el paquete económico y en las iniciativas que los modifiquen.',
    status: 'listo',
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
