'use client'
import Link from 'next/link'
import { usePathname } from 'next/navigation'

const LINKS = [['/', 'Home'], ['/planner', 'Planner'], ['/resources', 'All Resources']]

export default function Navbar() {
  const path = usePathname()
  return (
    <header className="border-b border-neutral-200 bg-white">
      <nav className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-5 py-4">
        <Link href="/" className="text-lg font-semibold tracking-tight">DevSpace</Link>
        <ul className="flex gap-1 text-sm">
          {LINKS.map(([href, label]) => (
            <li key={href}>
              <Link href={href} aria-current={path === href ? 'page' : undefined}
                className={`px-3 py-2 ${path === href ? 'bg-neutral-900 text-white' : 'text-neutral-600 hover:bg-neutral-100'}`}>{label}</Link>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  )
}
