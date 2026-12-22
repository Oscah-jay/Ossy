'use client'

import type { ReactNode } from 'react'
import { imageUrl } from './Media'

export function ImageLink({ src, children }: { src: string; children: ReactNode }) {
  return <a href={imageUrl(src)} target="_blank" rel="noopener noreferrer">{children}</a>
}
