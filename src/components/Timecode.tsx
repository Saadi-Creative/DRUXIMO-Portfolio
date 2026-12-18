import { useEffect, useState } from 'react'
import { useReducedMotion } from '../hooks/useReducedMotion'

export function Timecode() {
  const [section, setSection] = useState('00:00:00:00 / INTRO')
  const [introTimecode, setIntroTimecode] = useState('00:00:00:00 / INTRO')
  const [introActive, setIntroActive] = useState(true)
  const reducedMotion = useReducedMotion()

  useEffect(() => {
    const update = () => {
      const sections = Array.from(document.querySelectorAll<HTMLElement>('main section[id]'))
      let current = '00:00:00:00 / INTRO'

      for (const item of sections) {
        const rect = item.getBoundingClientRect()
        if (rect.top <= window.innerHeight * 0.35) {
          current = `00:00:${String(sections.indexOf(item)).padStart(2, '0')}:00 / ${item.id.toUpperCase()}`
        }
      }
      setSection(current)
    }

    update()
    window.addEventListener('scroll', update, { passive: true })
    return () => window.removeEventListener('scroll', update)
  }, [])

  useEffect(() => {
    if (reducedMotion) return

    const startedAt = performance.now()
    let previousFrame = -1
    let animationFrame = 0
    const tick = (now: number) => {
      const elapsed = now - startedAt
      const totalFrames = Math.floor((elapsed / 1000) * 24)
      if (totalFrames !== previousFrame) {
        previousFrame = totalFrames
        const seconds = String(Math.floor(totalFrames / 24)).padStart(2, '0')
        const frames = String(totalFrames % 24).padStart(2, '0')
        setIntroTimecode(`00:00:${seconds}:${frames} / INTRO`)
      }

      if (elapsed >= 1200) {
        setIntroActive(false)
        return
      }
      animationFrame = window.requestAnimationFrame(tick)
    }

    animationFrame = window.requestAnimationFrame(tick)
    return () => window.cancelAnimationFrame(animationFrame)
  }, [reducedMotion])

  return (
    <div className="timecode" aria-hidden="true">
      {!reducedMotion && introActive ? introTimecode : section}
    </div>
  )
}
