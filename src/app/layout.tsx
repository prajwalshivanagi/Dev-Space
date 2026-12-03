import type { Metadata } from 'next'
import { Plus_Jakarta_Sans } from 'next/font/google'
import Navbar from '@/components/Navbar'
import './globals.css'

const font = Plus_Jakarta_Sans({ subsets: ['latin'], variable: '--font-sans' })
export const metadata: Metadata = { title: 'DevSpace', description: 'Plan your software project and explore developer resources.' }

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={font.variable}>
      <body>
        <Navbar />
        <main className="mx-auto max-w-6xl px-5 py-10">{children}</main>
        <footer className="border-t border-neutral-200 bg-white py-6 text-center text-sm text-neutral-500">© 2026 DevSpace. Built by Prajwal PS.</footer>
      </body>
    </html>
  )
}
