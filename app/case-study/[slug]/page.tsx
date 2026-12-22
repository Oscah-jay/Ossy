import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { Wordmark } from '@/components/Chrome'
import { SmartImage } from '@/components/Media'
import { ImageLink } from '@/components/ImageLink'
import { projects, studies } from '@/lib/data'

type Props = { params: Promise<{ slug: string }> }

export const dynamicParams = false

export function generateStaticParams() {
  return Object.keys(studies).map((slug) => ({ slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const study = studies[(await params).slug]
  return study ? { title: `${study.title} — Oscah Juma`, description: study.intro } : {}
}

export default async function CaseStudyPage({ params }: Props) {
  const { slug } = await params
  const study = studies[slug]
  if (!study) notFound()

  const slugs = Object.keys(studies)
  const at = slugs.indexOf(slug)
  const previous = slugs[(at - 1 + slugs.length) % slugs.length]
  const next = slugs[(at + 1) % slugs.length]
  const kind = projects.find((p) => p.slug === slug)?.type ?? (slug === 'mercan-autospares' ? 'UI/UX' : 'Branding + UI/UX')
  const isFigma = study.projectUrl?.includes('figma.com')

  return <main id="main" className={`study-page study-${study.tone}`}>
    <header className="study-header"><Wordmark /><Link className="back-link" href="/#work">← Back to work</Link></header>
    <section className="study-hero container"><p className="eyebrow">{kind} case study / Selected work</p><h1>{study.title}<br /><em>{study.label}</em></h1><p className="study-intro">{study.intro}</p><SmartImage className="study-cover" src={study.image} alt={`${study.title} project`} sizes="90vw" priority /></section>
    
<section className="study-content container">
  <aside>
    <p className="eyebrow">The approach</p>
    <ol>
      {study.steps.map((step, index) => (
        <li key={step}>
          <span>0{index + 1}</span>
          {step}
        </li>
      ))}
    </ol>
  </aside>

  <div className="study-copy">
    <div>
      <p className="eyebrow">01 / The challenge</p>
      <h2>Start with the<br /><em>real problem.</em></h2>
      <p>{study.challenge}</p>
    </div>

    <div>
      <p className="eyebrow">02 / The approach</p>
      <h2>Make the complex<br /><em>feel possible.</em></h2>
      <p>{study.approach}</p>
    </div>

    <div>
      <p className="eyebrow">03 / The outcome</p>
      <h2>Useful by<br /><em>design.</em></h2>
      <p>{study.outcome}</p>
    </div>

    
{study.projectUrl && (
  <div className="study-live">
    <p className="eyebrow">04 / Explore the project</p>
    <a href={study.projectUrl} target="_blank" rel="noopener noreferrer">
      <span>
        <strong>{isFigma ? 'View the design in Figma' : 'Visit live project'}</strong>
        <small>{isFigma ? 'Explore the design file.' : 'Explore the project in its real environment.'}</small>
      </span>
      <b aria-hidden="true">↗</b>
    </a>
  </div>
)}

  </div>
</section>

    {study.gallery && (
      <section className="study-gallery container" aria-label={`${study.title} screens`}>
        <p className="eyebrow">Project screens</p>
        <div>{study.gallery.map((src, i) => <ImageLink key={src} src={src}><SmartImage src={src} alt={`${study.title} screen ${i + 1}`} sizes="(max-width: 700px) 90vw, 45vw" /></ImageLink>)}</div>
      </section>
    )}

    <nav className="study-pager container" aria-label="More case studies">
      <Link href={`/case-study/${previous}`}><small>← Previous</small>{studies[previous].title}</Link>
      <Link href={`/case-study/${next}`}><small>Next →</small>{studies[next].title}</Link>
    </nav>

    <footer className="study-footer container"><Link href="/#work">← View all work</Link><Link href="/#contact">Start a project ↗</Link></footer>
  </main>
}
