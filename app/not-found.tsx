import Link from 'next/link'
import { Wordmark } from '@/components/Chrome'

export default function NotFound() {
  return <main className="study-page" id="main">
    <header className="study-header"><Wordmark /></header>
    <section className="study-index container">
      <p className="eyebrow">404</p>
      <h1>Page <em>not found.</em></h1>
      <p><Link className="back-link" href="/">← Back home</Link></p>
    </section>
  </main>
}
