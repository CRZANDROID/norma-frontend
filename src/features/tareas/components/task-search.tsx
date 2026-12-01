import { exampleSearch } from '@/features/tareas/data/example-tasks'

type TaskSearchProps = {
  showRound?: boolean
  onlyRound?: boolean
}

export function TaskSearch({ showRound = false, onlyRound = false }: TaskSearchProps) {
  return (
    <>
      {onlyRound ? null : (
      <section className="flex flex-col gap-3 rounded-2xl border border-[#D5DBE4] bg-white p-6" aria-labelledby="tarea-fuentes">
        <h2
          id="tarea-fuentes"
          className="m-0 font-[Montserrat,Arial,sans-serif] text-base leading-6 font-semibold"
        >
          Fuentes
        </h2>
        <p className="m-0 text-sm text-[#434E5F]">
          Las {exampleSearch.sources.length} fuentes ligadas a {exampleSearch.client}.
        </p>
        <ul className="m-0 flex list-none flex-col gap-2 p-0">
          {exampleSearch.sources.map((source) => (
            <li
              key={source}
              className="rounded-lg border border-[#D5DBE4] px-3 py-2 text-sm"
            >
              {source}
            </li>
          ))}
        </ul>
      </section>
      )}

      {onlyRound ? null : (
      <section className="flex flex-col gap-3 rounded-2xl border border-[#D5DBE4] bg-white p-6" aria-labelledby="tarea-horario">
        <h2
          id="tarea-horario"
          className="m-0 font-[Montserrat,Arial,sans-serif] text-base leading-6 font-semibold"
        >
          Horario de búsqueda
        </h2>
        <p className="m-0 text-sm text-[#434E5F]">
          Es el mismo para las tareas de {exampleSearch.client}. No hay uno por tema.
        </p>
        <div className="flex flex-wrap gap-2" role="group" aria-label="Días">
          {exampleSearch.days.map((day) => (
            <span
              key={day.name}
              aria-pressed={day.on}
              className={`inline-flex size-11 items-center justify-center rounded-lg text-sm font-semibold ${day.on ? 'bg-[#26468A] text-white' : 'border border-[#738095] bg-white text-[#434E5F]'}`}
            >
              <span className="sr-only">{day.name}</span>
              <span aria-hidden>{day.label}</span>
            </span>
          ))}
        </div>
        <p className="m-0 font-[JetBrains_Mono,Menlo,Consolas,monospace] text-sm text-[#142744]">
          Hora {exampleSearch.hour}
        </p>
      </section>
      )}

      <section className="flex flex-col gap-2 rounded-2xl border border-[#D5DBE4] bg-white p-6" aria-labelledby="tarea-ronda">
        <h2
          id="tarea-ronda"
          className="m-0 font-[Montserrat,Arial,sans-serif] text-base leading-6 font-semibold"
        >
          Último resultado de la ronda
        </h2>
        <p className="m-0 font-[JetBrains_Mono,Menlo,Consolas,monospace] text-xs text-[#596679]">
          {exampleSearch.lastRound.at}
        </p>
        <p className="m-0 text-sm leading-[22px] text-[#142744]">
          {exampleSearch.lastRound.result}
        </p>
        {showRound ? (
          <ol className="m-0 flex list-none flex-col gap-3 p-0">
            {exampleSearch.steps.map((step) => (
              <li
                key={step.source}
                className="rounded-lg border border-[#EAEDF2] px-3 py-2"
              >
                <p className="m-0 text-sm font-semibold">{step.source}</p>
                <p className="m-0 text-sm text-[#434E5F]">{step.found}</p>
                {step.error ? (
                  <p className="m-0 text-[13px] text-[#950911]">{step.error}</p>
                ) : null}
              </li>
            ))}
          </ol>
        ) : null}
      </section>
    </>
  )
}
