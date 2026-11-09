import { useCallback, useEffect, useRef, useState } from 'react'

const REVEAL_DURATION = 560

export function useArcaneEyeReveal() {
  const [isRevealing, setIsRevealing] = useState(false)
  const timeout = useRef<number | null>(null)
  const pendingOpen = useRef<(() => void) | null>(null)

  useEffect(() => {
    const reducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    )
    const onPreferenceChange = () => {
      if (reducedMotion.matches && timeout.current !== null) {
        window.clearTimeout(timeout.current)
        timeout.current = null
        setIsRevealing(false)
        const openProject = pendingOpen.current
        pendingOpen.current = null
        openProject?.()
      }
    }

    reducedMotion.addEventListener('change', onPreferenceChange)
    return () => {
      reducedMotion.removeEventListener('change', onPreferenceChange)
      if (timeout.current !== null) {
        window.clearTimeout(timeout.current)
      }
      pendingOpen.current = null
    }
  }, [])

  const openWithReveal = useCallback((openProject: () => void) => {
    const reducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches

    if (timeout.current !== null) {
      window.clearTimeout(timeout.current)
      timeout.current = null
    }

    if (reducedMotion) {
      pendingOpen.current = null
      setIsRevealing(false)
      openProject()
      return
    }

    pendingOpen.current = openProject
    setIsRevealing(true)
    timeout.current = window.setTimeout(() => {
      timeout.current = null
      setIsRevealing(false)
      const callback = pendingOpen.current
      pendingOpen.current = null
      callback?.()
    }, REVEAL_DURATION)
  }, [])

  return { isRevealing, openWithReveal }
}
