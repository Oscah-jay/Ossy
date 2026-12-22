import type { Metadata } from 'next'
import Link from 'next/link'
import { Wordmark } from '@/components/Chrome'
import DesignGallery from '@/components/DesignGallery'

export const metadata: Metadata = { title: 'All designs — Oscah Juma' }

export default function DesignsPage() {
  return (
    <main className="designs-page" id="main">
      <header className="site-header designs-header">
        <Wordmark />
        <Link className="back-link" href="/">← Back home</Link>
      </header>
      <section className="designs-hero container">
        <p className="eyebrow">03 / Full graphic archive</p>
        <h1>All the <em>things</em><br />I make.</h1>
        <p className="designs-intro">A working archive of identities, editorial worlds, digital campaigns, and motion studies built to give ideas a distinct point of view.</p>
      </section>
      <DesignGallery />
      <footer className="designs-footer container">
        <span>© 2026 Oscah Juma</span>
        <Link href="/">Back to portfolio ↑</Link>
      </footer>
    </main>
  )
}
