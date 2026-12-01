export type TaskStatus = 'curso' | 'listo'

export type ExampleTask = {
  theme: string
  client: string
  instructions: string
  status: TaskStatus
}

export const exampleTasks: ExampleTask[] = [
  {
    theme: 'etiquetado',
    client: 'Coca-Cola México',
    instructions:
      'Vigilar cambios de etiquetado frontal en bebidas: normas, iniciativas y comunicados que obliguen a declarar azúcares o advertencias.',
    status: 'curso',
  },
  {
    theme: 'impuestos',
    client: 'Coca-Cola México',
    instructions:
      'Vigilar cambios de impuestos a bebidas saborizadas en el paquete económico y en las iniciativas que los modifiquen.',
    status: 'listo',
  },
]

export function taskStatusLabel(status: TaskStatus) {
  return status === 'curso' ? 'En curso' : 'Listo'
}
