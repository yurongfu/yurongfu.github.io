import { useEffect, useRef, useState } from 'react'
import type { CSSProperties } from 'react'
import './PetalCursorTrail.css'
import { RosePetal } from './RosePetal'

const PETAL_COLORS = ['#d7c5dd', '#8e5264', '#a83f40', '#b9a67b']
const MAX_PETALS = 14
const SPAWN_INTERVAL = 54

type Petal = {
  id: number
  x: number
  y: number
  color: string
  variant: number
  drift: number
  rotation: number
  duration: number
}

export function PetalCursorTrail() {
  const [petals, setPetals] = useState<Petal[]>([])
  const nextId = useRef(0)
  const lastSpawn = useRef(0)
  const activeIds = useRef(new Set<number>())
  const activeCount = useRef(0)

  useEffect(() => {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)')
    const coarsePointer = window.matchMedia('(pointer: coarse)')
    let queuedPoint: { x: number; y: number; time: number } | null = null
    let frame: number | null = null

    const enabled = () =>
      navigator.maxTouchPoints === 0 &&
      !coarsePointer.matches &&
      !reducedMotion.matches

    const clear = () => {
      if (frame !== null) {
        window.cancelAnimationFrame(frame)
        frame = null
      }
      queuedPoint = null
      activeIds.current.clear()
      activeCount.current = 0
      setPetals([])
    }

    const processPoint = () => {
      frame = null
      if (!enabled()) {
        clear()
        return
      }

      const point = queuedPoint
      queuedPoint = null
      if (
        point &&
        point.time - lastSpawn.current >= SPAWN_INTERVAL &&
        activeCount.current < MAX_PETALS
      ) {
        const id = nextId.current++
        const petal: Petal = {
          id,
          x: point.x,
          y: point.y,
          color: PETAL_COLORS[id % PETAL_COLORS.length],
          variant: id % 3,
          drift: ((id % 5) - 2) * 13,
          rotation: (id % 2 === 0 ? 1 : -1) * (18 + (id % 4) * 8),
          duration: 1050 + (id % 4) * 140,
        }

        lastSpawn.current = point.time
        activeIds.current.add(id)
        activeCount.current += 1
        setPetals((current) => [...current, petal])
      }
    }

    const onPointerMove = (event: PointerEvent) => {
      if (
        !enabled() ||
        (event.pointerType !== 'mouse' && event.pointerType !== 'pen')
      ) {
        return
      }

      queuedPoint = {
        x: event.clientX,
        y: event.clientY,
        time: performance.now(),
      }
      if (frame === null) {
        frame = window.requestAnimationFrame(processPoint)
      }
    }

    const onPreferenceChange = () => {
      if (enabled()) {
        window.addEventListener('pointermove', onPointerMove, { passive: true })
      } else {
        window.removeEventListener('pointermove', onPointerMove)
        clear()
      }
    }

    if (enabled()) {
      window.addEventListener('pointermove', onPointerMove, { passive: true })
    }
    reducedMotion.addEventListener('change', onPreferenceChange)
    coarsePointer.addEventListener('change', onPreferenceChange)

    return () => {
      window.removeEventListener('pointermove', onPointerMove)
      reducedMotion.removeEventListener('change', onPreferenceChange)
      coarsePointer.removeEventListener('change', onPreferenceChange)
      clear()
    }
  }, [])

  const removePetal = (id: number) => {
    if (activeIds.current.delete(id)) {
      activeCount.current = Math.max(0, activeCount.current - 1)
    }
    setPetals((current) => current.filter((petal) => petal.id !== id))
  }

  return (
    <div className="petal-trail" aria-hidden="true">
      {petals.map((petal) => (
        <span
          className="petal-trail__item"
          key={petal.id}
          style={
            {
              left: petal.x,
              top: petal.y,
              '--petal-drift': `${petal.drift}px`,
              '--petal-rotation': `${petal.rotation}deg`,
              '--petal-end-rotation': `${petal.rotation * 2.4}deg`,
              animationDuration: `${petal.duration}ms`,
            } as CSSProperties
          }
          onAnimationEnd={() => removePetal(petal.id)}
        >
          <RosePetal color={petal.color} variant={petal.variant} />
        </span>
      ))}
    </div>
  )
}
