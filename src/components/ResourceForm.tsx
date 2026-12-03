'use client'
import { useState } from 'react'
import { CATEGORIES } from '@/lib/types'
import type { Resource } from '@/lib/types'

type Draft = Omit<Resource, 'id'>
const EMPTY: Draft = { title: '', description: '', url: '', category: '', tech: '' }

function validate(d: Draft) {
  const e: Partial<Record<keyof Draft, string>> = {}
  if (d.title.trim().length < 3) e.title = 'Enter a title of at least 3 characters.'
  if (d.description.trim().length < 10) e.description = 'Enter a description of at least 10 characters.'
  try { if (!/^https?:$/.test(new URL(d.url.trim()).protocol)) throw new Error() } catch { e.url = 'Enter a valid URL starting with http:// or https://.' }
  if (!d.category) e.category = 'Choose a category.'
  if (!d.tech.trim()) e.tech = 'Enter a related technology.'
  return e
}

export default function ResourceForm({ onAdd, onCancel }: { onAdd: (d: Draft) => void; onCancel: () => void }) {
  const [d, setD] = useState<Draft>(EMPTY)
  const [errors, setErrors] = useState<Partial<Record<keyof Draft, string>>>({})
  const set = (k: keyof Draft) => (e: { target: { value: string } }) => setD({ ...d, [k]: e.target.value })
  const submit = (e: React.FormEvent) => {
    e.preventDefault()
    const found = validate(d)
    setErrors(found)
    if (Object.keys(found).length === 0) { onAdd({ ...d, title: d.title.trim(), description: d.description.trim(), url: d.url.trim(), tech: d.tech.trim() }); setD(EMPTY) }
  }
  const field = (k: keyof Draft, label: string, el: React.ReactNode) => (
    <label className="block text-sm font-medium">{label}{el}
      {errors[k] && <span role="alert" className="mt-1 block text-xs font-normal text-red-700">{errors[k]}</span>}</label>
  )
  return (
    <form onSubmit={submit} noValidate className="panel mb-8 grid gap-4 p-6 sm:grid-cols-2">
      <h2 className="text-lg font-semibold sm:col-span-2">Add a resource</h2>
      {field('title', 'Resource title', <input className="input" value={d.title} onChange={set('title')} />)}
      {field('url', 'Website URL', <input className="input" value={d.url} onChange={set('url')} placeholder="https://" />)}
      <div className="sm:col-span-2">{field('description', 'Description', <textarea className="input" rows={3} value={d.description} onChange={set('description')} />)}</div>
      {field('category', 'Category', (
        <select className="input" value={d.category} onChange={set('category')}>
          <option value="">Select a category</option>{CATEGORIES.map(c => <option key={c}>{c}</option>)}
        </select>))}
      {field('tech', 'Related technology', <input className="input" value={d.tech} onChange={set('tech')} placeholder="e.g. React" />)}
      <div className="flex gap-3 sm:col-span-2">
        <button type="submit" className="btn">Add resource</button>
        <button type="button" className="btn-light" onClick={onCancel}>Cancel</button>
      </div>
    </form>
  )
}
