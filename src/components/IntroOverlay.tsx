import { useEffect, useRef, useState } from 'react'
import './IntroOverlay.css'

const SEEN_KEY = 'yurong-archive:intro-seen'
const FADE_MS = 900

/**
 * Plays the opening animation (public/intro/index.html) over the homepage
 * once per browser session. Add `?intro` to the URL to watch it again.
 */
function shouldPlayIntro() {
  if (new URLSearchParams(window.location.search).has('intro')) return true
  try {
    return sessionStorage.getItem(SEEN_KEY) !== '1'
  } catch {
    return true
  }
}

export function IntroOverlay() {
  const [state, setState] = useState<'playing' | 'leaving' | 'done'>(() =>
    shouldPlayIntro() ? 'playing' : 'done',
  )
  const frameRef = useRef<HTMLIFrameElement>(null)

  useEffect(() => {
    if (state === 'done') return
    const { overflow } = document.body.style
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = overflow
    }
  }, [state])

  useEffect(() => {
    if (state !== 'playing') return
    const onMessage = (event: MessageEvent) => {
      if (event.origin !== window.location.origin) return
      if (event.source !== frameRef.current?.contentWindow) return
      if (event.data?.type !== 'yurong-intro:done') return
      try {
        sessionStorage.setItem(SEEN_KEY, '1')
      } catch {
        /* private mode: the intro simply plays again next time */
      }
      setState('leaving')
    }
    window.addEventListener('message', onMessage)
    return () => window.removeEventListener('message', onMessage)
  }, [state])

  useEffect(() => {
    if (state !== 'leaving') return
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const timer = window.setTimeout(() => {
      setState('done')
      if (window.location.search.includes('intro')) {
        const url = new URL(window.location.href)
        url.searchParams.delete('intro')
        window.history.replaceState(null, '', url)
      }
    }, reduced ? 0 : FADE_MS)
    return () => window.clearTimeout(timer)
  }, [state])

  if (state === 'done') return null

  return (
    <div
      className={`intro-overlay${state === 'leaving' ? ' intro-overlay--leaving' : ''}`}
    >
      <iframe
        ref={frameRef}
        className="intro-overlay__frame"
        src="/intro/index.html"
        title="Yurong's Archive — opening animation"
        onLoad={() => frameRef.current?.focus()}
      />
    </div>
  )
}
