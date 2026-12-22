'use client'

import Link from 'next/link'
import { useEffect, useState } from 'react'

export function Wordmark() {
  return <Link className="wordmark" href="/#top" aria-label="Oscah Juma home"><span className="mark">O</span><span>Oscah<br />Juma</span></Link>
}

export function ScrollProgress() {
  useEffect(() => {
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight
      document.documentElement.style.setProperty('--scroll-progress', `${max > 0 ? Math.min((window.scrollY / max) * 100, 100) : 0}%`)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])
  return <div className="scroll-progress" aria-hidden="true" />
}

export function CopyEmail({ email }: { email: string }) {
  const [status, setStatus] = useState('Copy email')
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(email)
      setStatus('Copied ✓')
    } catch {
      setStatus('Select the address above to copy')
    }
    setTimeout(() => setStatus('Copy email'), 2500)
  }
  return <button type="button" className="copy-email" onClick={copy} aria-live="polite">{status}</button>
}
