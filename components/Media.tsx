'use client'

import { useEffect, useRef } from 'react'
import manifest from '@/lib/media-manifest.json'

type Entry = { base: string; widths: number[]; width: number; height: number }
const images = manifest as Record<string, Entry>

export const imageUrl = (src: string) => {
  const entry = images[src]
  return entry ? `${entry.base}-${entry.widths[entry.widths.length - 1]}.webp` : encodeURI(src).replace(/%25/g, '%')
}

export function SmartImage({ src, alt, sizes = '100vw', priority = false, className }: { src: string; alt: string; sizes?: string; priority?: boolean; className?: string }) {
  const entry = images[src]
  return (
    <img
      src={imageUrl(src)}
      srcSet={entry?.widths.map((w) => `${entry.base}-${w}.webp ${w}w`).join(', ')}
      sizes={entry ? sizes : undefined}
      width={entry?.width}
      height={entry?.height}
      alt={alt}
      className={className}
      loading={priority ? 'eager' : 'lazy'}
      fetchPriority={priority ? 'high' : undefined}
      decoding="async"
    />
  )
}

// Downloads and plays only while on screen.
export function LazyVideo({ src, poster, label }: { src: string; poster?: string; label: string }) {
  const ref = useRef<HTMLVideoElement>(null)

  useEffect(() => {
    const video = ref.current
    if (!video) return
    const saveData = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData
    if (saveData || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        if (!video.src) video.src = src
        video.play().catch(() => {})
      } else video.pause()
    }, { threshold: 0.25 })
    observer.observe(video)
    return () => observer.disconnect()
  }, [src])

  return <video ref={ref} poster={poster ? imageUrl(poster) : undefined} muted loop playsInline preload="none" aria-label={label} />
}
