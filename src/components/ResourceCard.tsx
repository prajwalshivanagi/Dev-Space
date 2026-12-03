import type { Resource } from '@/lib/types'

export default function ResourceCard({ item }: { item: Resource }) {
  return (
    <article className="panel flex flex-col gap-3 p-5">
      <div className="flex flex-wrap gap-2 text-xs">
        <span className="bg-neutral-900 px-2 py-1 text-white">{item.category}</span>
        <span className="border border-neutral-300 px-2 py-1 text-neutral-600">{item.tech}</span>
      </div>
      <h3 className="font-semibold">{item.title}</h3>
      <p className="flex-1 text-sm text-neutral-600">{item.description}</p>
      <a href={item.url} target="_blank" rel="noopener noreferrer" className="text-sm font-medium underline underline-offset-4">Visit resource</a>
    </article>
  )
}
