import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useReducedMotion } from '../hooks/useReducedMotion'

gsap.registerPlugin(ScrollTrigger)

export function ProgressIndicator() {
  const barRef = useRef<HTMLDivElement>(null)
  const reducedMotion = useReducedMotion()

  useEffect(() => {
    if (reducedMotion || !barRef.current) return

    const trigger = ScrollTrigger.create({
      start: 0,
      end: 'max',
      onUpdate: (self) => {
        gsap.set(barRef.current, { scaleX: self.progress })
      },
    })

    return () => trigger.kill()
  }, [reducedMotion])

  return (
    <div className="progress-track" aria-hidden="true">
      <div ref={barRef} className="progress-bar" />
    </div>
  )
}
