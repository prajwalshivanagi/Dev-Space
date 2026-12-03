'use client'
import { useState } from 'react'
import ResourceCard from '@/components/ResourceCard'
import ResourceForm from '@/components/ResourceForm'
import { useResources } from '@/lib/resources'
import { CATEGORIES } from '@/lib/types'

export default function ResourcesPage() {
  const { items, loading, error, add } = useResources()
  const [q, setQ] = useState('')
  const [cat, setCat] = useState('All')
  const [adding, setAdding] = useState(false)

  const shown = items.filter(i =>
    (cat === 'All' || i.category === cat) &&
    `${i.title} ${i.description} ${i.tech} ${i.category}`.toLowerCase().includes(q.trim().toLowerCase()))

  return (
    <>
      <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
        <div><h1 className="text-3xl font-semibold">All Resources</h1>
          <p className="mt-1 text-neutral-600">Useful documentation, tutorials and tools for developers.</p></div>
        <button className="btn" onClick={() => setAdding(true)}>Add Resource</button>
      </div>

      {adding && <ResourceForm onAdd={d => { add(d); setAdding(false); setCat('All'); setQ('') }} onCancel={() => setAdding(false)} />}

      <div className="mb-6 flex flex-wrap gap-3">
        <input type="search" aria-label="Search resources" className="input max-w-sm" style={{ marginTop: 0 }} placeholder="Search by title, tech or description"
          value={q} onChange={e => setQ(e.target.value)} />
        <div className="flex flex-wrap gap-2">
          {['All', ...CATEGORIES].map(c => (
            <button key={c} aria-pressed={cat === c} className={cat === c ? 'btn' : 'btn-light'} onClick={() => setCat(c)}>{c}</button>
          ))}
        </div>
      </div>

      {error && <p role="alert" className="mb-4 border border-red-200 bg-red-50 p-3 text-sm text-red-800">{error}</p>}
      {loading ? <p className="text-neutral-500">Loading resources…</p>
        : shown.length === 0 ? <p className="panel p-8 text-center text-neutral-600">No resources match your search. Try another keyword or add a new resource.</p>
        : <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{shown.map(i => <ResourceCard key={i.id} item={i} />)}</div>}
    </>
  )
}
