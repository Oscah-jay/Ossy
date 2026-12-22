'use client'

import Link from 'next/link'
import { useState } from 'react'
import { projects } from '@/lib/data'
import { LazyVideo, SmartImage } from './Media'

const filters: [string, string, string[]][] = [
  ['all', 'All work', []],
  ['uiux', 'UI/UX', ['uiux']],
  ['graphic', 'Graphic', ['graphic', 'branding']],
]

export default function Work() {
  const [filter, setFilter] = useState('all')
  const categories = filters.find(([key]) => key === filter)![2]
  const shown = filter === 'all' ? projects : projects.filter((p) => categories.includes(p.category))

  return (
    <section className="work-section container" id="work">
      <div className="section-heading">
        <div>
          <p className="eyebrow">01 / Selected work</p>
          <h2>A mix of <em>thinking</em><br />and making.</h2>
        </div>
        <div className="filter-bar" role="group" aria-label="Filter projects">
          {filters.map(([key, label]) => (
            <button type="button" key={key} aria-pressed={filter === key} className={filter === key ? 'filter active' : 'filter'} onClick={() => setFilter(key)}>{label}</button>
          ))}
        </div>
      </div>

      <div className="project-grid">
        {shown.map((project, index) => (
          <article className={`project-card card-${project.tone}`} key={project.id}>
            <Link href={`/case-study/${project.slug}`} aria-label={`View ${project.title}`}>
              <div className={`project-visual visual-${project.tone}`}>
                {project.video
                  ? <LazyVideo src={project.video} poster={project.poster} label={`${project.title} project preview`} />
                  : <SmartImage src={project.image!} alt={`${project.title} project preview`} sizes="(max-width: 500px) 90vw, (max-width: 800px) 45vw, 40vw" priority={index === 0} />}
                <span className="visual-number">{project.id}</span>
              </div>
            </Link>
            <div className="project-info">
              <div>
                <p className="project-type">{project.type} <span>{project.year}</span></p>
                <h3>{project.title}</h3>
                <p className="project-description">{project.description}</p>
              </div>
              <Link className="arrow-link" href={`/case-study/${project.slug}`} aria-label={`View ${project.title}`}>↗</Link>
            </div>
            <div className="tag-list">{project.tags.map((tag) => <span key={tag}>{tag}</span>)}</div>
          </article>
        ))}
      </div>

      <div className="work-links">
        <Link className="view-all-designs" href="/case-study">All case studies <span>↗</span></Link>
        <Link className="view-all-designs" href="/designs">View all designs <span>↗</span></Link>
      </div>
    </section>
  )
}
