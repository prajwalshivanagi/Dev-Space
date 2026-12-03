'use client'
import { useState } from 'react'
import PlanView from '@/components/PlanView'
import { generatePlan } from '@/lib/recommend'
import type { Plan } from '@/lib/types'

const EXAMPLES = ['E-commerce website', 'Job application tracker', 'AI-powered study assistant', 'Personal portfolio', 'Task management application',
  'Blog or content website', 'Real-time chat app', 'Booking and reservation system', 'Analytics dashboard', 'Social media platform',
  'Online learning platform', 'Weather or public API app', 'Expense and budget app']

export default function PlannerPage() {
  const [text, setText] = useState('')
  const [plan, setPlan] = useState<Plan | null>(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const submit = () => {
    if (text.trim().length < 10) { setError('Please describe your project in at least 10 characters.'); return }
    setError(''); setLoading(true)
    setTimeout(() => {
      try { setPlan(generatePlan(text)) } catch { setError('Something went wrong while generating the plan. Please try again.') }
      setLoading(false)
    }, 600)
  }

  if (plan) {
    return (
      <>
        <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
          <div><p className="label">Plan generated</p><h1 className="text-3xl font-semibold">{plan.name}</h1></div>
          <div className="flex gap-3">
            <button className="btn-light" onClick={() => setPlan(null)}>Modify description</button>
            <button className="btn" onClick={() => { setText(''); setPlan(null) }}>Plan another project</button>
          </div>
        </div>
        <PlanView plan={plan} />
      </>
    )
  }

  return (
    <section className="panel mx-auto max-w-3xl p-6 sm:p-10">
      <h1 className="text-3xl font-semibold">Welcome back, developer.</h1>
      <p className="mt-2 text-neutral-600">Describe your idea and get a stack recommendation with a full roadmap.</p>
      <label htmlFor="idea" className="mt-8 block text-sm font-medium">What are you planning to build?</label>
      <textarea id="idea" rows={6} className="input" value={text} onChange={e => { setText(e.target.value); setError('') }}
        placeholder="Example: A website where students can save notes and take practice quizzes." />
      {error && <p role="alert" className="mt-2 text-sm text-red-700">{error}</p>}
      <p className="mt-5 text-sm text-neutral-500">Or start from an example:</p>
      <div className="mt-2 flex flex-wrap gap-2">
        {EXAMPLES.map(x => <button key={x} className="btn-light" onClick={() => { setText(`I want to build this application: ${x}.`); setError('') }}>{x}</button>)}
      </div>
      <button className="btn mt-8" onClick={submit} disabled={loading}>{loading ? 'Generating plan…' : 'Generate Plan'}</button>
    </section>
  )
}
