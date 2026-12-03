import Link from 'next/link'

const STAGES = [
  ['Requirements', 'Turn an idea into users, features and clear requirements.'],
  ['Tech stack', 'Get frontend, backend, database and auth choices, each with a reason.'],
  ['Planning', 'See the architecture, folder structure and development phases.'],
  ['Testing', 'Know what to test, how to handle errors and basic security.'],
  ['Deployment', 'Pick hosting, set up environments and follow a checklist.'],
]
const TECH = ['Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'Node.js', 'PostgreSQL', 'Vercel']

export default function Home() {
  return (
    <>
      <section className="panel px-6 py-16 text-center">
        <h1 className="mx-auto max-w-3xl text-4xl font-semibold tracking-tight sm:text-5xl">Plan your software project before you write the first line of code.</h1>
        <p className="mx-auto mt-5 max-w-2xl text-neutral-600">Describe what you want to build. DevSpace suggests a technology stack and a step-by-step roadmap from requirements to deployment, and keeps a library of useful developer resources.</p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link href="/planner" className="btn">Get Started</Link>
          <Link href="/resources" className="btn-light">Browse resources</Link>
        </div>
      </section>

      <ul className="my-10 flex flex-wrap justify-center gap-x-10 gap-y-3 text-sm font-medium text-neutral-500">
        {TECH.map(t => <li key={t}>{t}</li>)}
      </ul>

      <section>
        <h2 className="mx-auto mb-8 max-w-xl text-center text-2xl font-semibold">From idea to deployment in five clear stages</h2>
        <ol className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {STAGES.map(([title, text], i) => (
            <li key={title} className="panel p-5">
              <p className="label">Stage {i + 1}</p>
              <h3 className="mb-2 font-semibold">{title}</h3>
              <p className="text-sm text-neutral-600">{text}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="panel mt-12 px-6 py-14 text-center">
        <h2 className="text-2xl font-semibold">Tell us what you are building</h2>
        <p className="mx-auto mt-3 max-w-md text-neutral-600">An online store, a tracker, a portfolio or something else. Start with one sentence.</p>
        <Link href="/planner" className="btn mt-6">Open the planner</Link>
      </section>
    </>
  )
}