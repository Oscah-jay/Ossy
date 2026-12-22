import type { Metadata } from 'next'
import Link from 'next/link'
import { Wordmark } from '@/components/Chrome'
import { SmartImage } from '@/components/Media'
import { studies } from '@/lib/data'

export const metadata: Metadata = { title: 'Case studies — Oscah Juma' }

export default function CaseStudiesPage() {
  const list = Object.entries(studies)
  return <main className="study-page" id="main">
    <header className="study-header"><Wordmark /><Link className="back-link" href="/#work">← Back to work</Link></header>
    <section className="study-index container">
      <p className="eyebrow">{list.length} projects</p>
      <h1>Case <em>studies.</em></h1>
      <div className="study-index-grid">
        {list.map(([slug, study], i) => (
          <Link className="study-card" href={`/case-study/${slug}`} key={slug}>
            <div className={`study-card-image visual-${study.tone}`}><SmartImage src={study.image} alt="" sizes="(max-width: 700px) 90vw, 45vw" priority={i < 2} /></div>
            <h2>{study.title}</h2>
            <p>{study.label}</p>
          </Link>
        ))}
      </div>
    </section>
    <footer className="study-footer container"><Link href="/">← Back home</Link><Link href="/#contact">Start a project ↗</Link></footer>
  </main>
}
