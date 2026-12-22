'use client'

import Link from 'next/link'
import { useState, type KeyboardEvent } from 'react'
import { caseStudies } from '@/lib/data'

export default function CaseTabs() {
  const [active, setActive] = useState(0)
  const item = caseStudies[active]

  const onKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    const step = ['ArrowDown', 'ArrowRight'].includes(e.key) ? 1 : ['ArrowUp', 'ArrowLeft'].includes(e.key) ? -1 : 0
    if (!step) return
    e.preventDefault()
    const next = (active + step + caseStudies.length) % caseStudies.length
    setActive(next)
    ;(e.currentTarget.children[next] as HTMLElement).focus()
  }

  return (
    <div className="case-layout">
      <div className="case-tabs" role="tablist" aria-label="Case studies" aria-orientation="vertical" onKeyDown={onKeyDown}>
        {caseStudies.map((study, index) => (
          <button type="button" key={study.slug} id={`tab-${study.slug}`} role="tab" aria-selected={active === index} aria-controls="case-panel" tabIndex={active === index ? 0 : -1} className={active === index ? 'case-tab active' : 'case-tab'} onClick={() => setActive(index)}>
            <span>0{index + 1}</span>{study.title}<b>↗</b>
          </button>
        ))}
      </div>
      <article className={`case-detail detail-${item.tone}`} id="case-panel" role="tabpanel" aria-labelledby={`tab-${item.slug}`}>
        <p className="case-kicker">{item.title} / Product design</p>
        <h3>{item.label}</h3>
        <p>{item.copy}</p>
        <Link className="case-read" href={`/case-study/${item.slug}`}>Read the case study ↗</Link>
        <div className="case-stats">{item.stats.map(([value, label]) => <div key={label}><strong>{value}</strong><span>{label}</span></div>)}</div>
        <div className="case-art" aria-hidden="true"><span className="wireframe-top" /><span className="wireframe-card" /><span className="wireframe-side" /><span className="wireframe-button" /></div>
      </article>
    </div>
  )
}
