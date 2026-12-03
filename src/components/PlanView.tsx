import type { Plan } from '@/lib/types'

export default function PlanView({ plan }: { plan: Plan }) {
  return (
    <div className="grid gap-6 lg:grid-cols-[200px_1fr]">
      <aside className="lg:sticky lg:top-6 lg:self-start">
        <ol className="flex flex-wrap gap-2 text-sm lg:flex-col">
          {plan.stages.map(s => (
            <li key={s.id}><a href={`#stage-${s.id}`} className="block border border-neutral-200 bg-white px-3 py-2 hover:bg-neutral-100">{s.id}. {s.title}</a></li>
          ))}
        </ol>
      </aside>
      <div className="space-y-6">
        {plan.stages.map(s => (
          <section key={s.id} id={`stage-${s.id}`} className="panel scroll-mt-6 p-6">
            <p className="label">Stage {s.id}</p>
            <h2 className="mb-5 text-xl font-semibold">{s.title}</h2>
            <div className="grid gap-6 sm:grid-cols-2">
              {s.sections.map(sec => (
                <div key={sec.heading}>
                  <h3 className="mb-2 text-sm font-semibold">{sec.heading}</h3>
                  {sec.code ? (
                    <pre className="overflow-x-auto bg-neutral-100 p-3 text-xs">{sec.items.map(i => i.label).join('\n')}</pre>
                  ) : (
                    <ul className="space-y-2 text-sm text-neutral-700">
                      {sec.items.map(i => (
                        <li key={i.label}><span className={i.note ? 'font-medium text-neutral-900' : ''}>{i.label}</span>
                          {i.note && <p className="text-neutral-500">{i.note}</p>}</li>
                      ))}
                    </ul>
                  )}
                </div>
              ))}
            </div>
          </section>
        ))}
      </div>
    </div>
  )
}
