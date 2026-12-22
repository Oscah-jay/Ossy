'use client'

import { useEffect, useRef, useState } from 'react'
import { designs, type Design } from '@/lib/data'
import Lightbox, { getEmbedUrl } from './Lightbox'
import { SmartImage } from './Media'

const filters = [['all', 'All work'], ['identity', 'Identity'], ['ui-ux', 'UI/UX'], ['editorial', 'Editorial'], ['digital', 'Digital'], ['motion', 'Motion']] as const

function Card({ design, index, onOpen }: { design: Design; index: number; onOpen: () => void }) {
  const videoRef = useRef<HTMLVideoElement>(null)
  const preview = design.video && !getEmbedUrl(design.video)

  const start = () => {
    const video = videoRef.current
    if (!video || !window.matchMedia('(hover: hover)').matches) return
    if (!video.src) video.src = design.video!
    video.play().catch(() => {})
  }

  return (
    <article className={`design-preview preview-${design.size}`}>
      <button
        type="button"
        className="design-image-button"
        aria-label={`${design.video ? 'Play' : 'View'} ${design.title}`}
        onClick={onOpen}
        onMouseEnter={start}
        onMouseLeave={() => videoRef.current?.pause()}
      >
        <div className="design-image">
          <SmartImage src={design.image} alt={`${design.title} design preview`} sizes="(max-width: 500px) 90vw, (max-width: 800px) 45vw, 40vw" priority={index < 2} />
          {preview && <video ref={videoRef} className="design-hover-video" muted loop playsInline preload="none" />}
          <span className="preview-index">{String(index + 1).padStart(2, '0')}</span>
          {design.video && <><span className="motion-badge">Motion ↗</span><span className="play-icon" aria-hidden="true">▶</span></>}
        </div>
        <div className="design-meta">
          <div>
            <p>{design.type} / {design.year}</p>
            <h2>{design.title}</h2>
          </div>
          <span className="preview-arrow" aria-hidden="true">↗</span>
        </div>
      </button>
    </article>
  )
}

export default function DesignGallery() {
  const [filter, setFilter] = useState('all')
  const [active, setActive] = useState<number | null>(null)

  useEffect(() => {
    const wanted = new URLSearchParams(window.location.search).get('filter')
    if (wanted && filters.some(([key]) => key === wanted)) setFilter(wanted)
  }, [])

  const choose = (key: string) => {
    setFilter(key)
    window.history.replaceState(null, '', key === 'all' ? window.location.pathname : `?filter=${key}`)
  }

  const shown = filter === 'all' ? designs : designs.filter((d) => d.category === filter)

  return (
    <section className="designs-archive container" aria-label="Design archive">
      <div className="archive-toolbar">
        <p className="archive-count" aria-live="polite">Showing {shown.length} of {designs.length} projects</p>
        <div className="filter-bar" role="group" aria-label="Filter designs">
          {filters.map(([key, label]) => (
            <button type="button" key={key} aria-pressed={filter === key} className={filter === key ? 'filter active' : 'filter'} onClick={() => choose(key)}>{label}</button>
          ))}
        </div>
      </div>
      <div className="design-gallery">
        {shown.map((design, index) => <Card key={design.title} design={design} index={index} onOpen={() => setActive(index)} />)}
      </div>
      {active !== null && (
        <Lightbox design={shown[active]} onClose={() => setActive(null)} onStep={(step) => setActive((active + step + shown.length) % shown.length)} />
      )}
    </section>
  )
}
