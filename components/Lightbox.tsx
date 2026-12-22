'use client'

import { useEffect, useRef } from 'react'
import Link from 'next/link'
import type { Design } from '@/lib/data'
import { SmartImage, imageUrl } from './Media'

// Turns a YouTube/Vimeo link into an embeddable URL. Returns null for direct video files.
export function getEmbedUrl(url: string): string | null {
  const yt = url.match(/(?:youtube\.com\/(?:watch\?v=|embed\/|shorts\/)|youtu\.be\/)([\w-]{6,})/)
  if (yt) return `https://www.youtube.com/embed/${yt[1]}?autoplay=1&rel=0`
  const vm = url.match(/vimeo\.com\/(?:video\/)?(\d+)/)
  if (vm) return `https://player.vimeo.com/video/${vm[1]}?autoplay=1`
  return null
}

export default function Lightbox({ design, onClose, onStep }: { design: Design; onClose: () => void; onStep: (step: number) => void }) {
  const dialog = useRef<HTMLDialogElement>(null)
  const touchX = useRef<number | null>(null)

  // A native modal dialog traps focus and restores it on close.
  useEffect(() => {
    const node = dialog.current
    node?.showModal()
    const previous = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = previous
      node?.close()
    }
  }, [])

  const embed = design.video ? getEmbedUrl(design.video) : null

  return (
    <dialog
      ref={dialog}
      className="lightbox"
      aria-label={design.title}
      onCancel={(e) => { e.preventDefault(); onClose() }}
      onClick={(e) => e.target === e.currentTarget && onClose()}
      onKeyDown={(e) => {
        if (e.target instanceof HTMLVideoElement) return
        if (e.key === 'ArrowRight') onStep(1)
        if (e.key === 'ArrowLeft') onStep(-1)
      }}
      onTouchStart={(e) => { touchX.current = e.touches[0].clientX }}
      onTouchEnd={(e) => {
        if (touchX.current === null || e.target instanceof HTMLVideoElement) return
        const distance = e.changedTouches[0].clientX - touchX.current
        if (Math.abs(distance) > 60) onStep(distance < 0 ? 1 : -1)
        touchX.current = null
      }}
    >
      <div className="lightbox-inner">
        <div className="lightbox-bar">
          <p>{design.type} / {design.year} — {design.title}</p>
          <div>
            <button type="button" onClick={() => onStep(-1)} aria-label="Previous project">←</button>
            <button type="button" onClick={() => onStep(1)} aria-label="Next project">→</button>
            <button type="button" onClick={onClose} aria-label="Close">✕</button>
          </div>
        </div>
        <div className="lightbox-media" key={design.title}>
          {design.video ? (
            embed
              ? <iframe src={embed} title={design.title} allow="autoplay; fullscreen; picture-in-picture" allowFullScreen />
              : <video src={design.video} poster={imageUrl(design.image)} controls autoPlay playsInline />
          ) : (
            [design.image, ...(design.gallery ?? [])].map((src, i) => (
              <SmartImage key={src} src={src} alt={`${design.title}, view ${i + 1}`} priority={i === 0} />
            ))
          )}
        </div>
        {design.slug && <Link className="lightbox-link" href={`/case-study/${design.slug}`}>Read the case study ↗</Link>}
      </div>
    </dialog>
  )
}
