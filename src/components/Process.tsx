import { useLayoutEffect, useRef, useState } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import contentJson from '../data/content.json'
import type { ContentData } from '../data/content'

gsap.registerPlugin(ScrollTrigger)

export function Process() {
  const steps = (contentJson as ContentData).process
  const sectionRef = useRef<HTMLElement>(null)
  const pinRef = useRef<HTMLDivElement>(null)
  const [activeIndex, setActiveIndex] = useState(0)

  useLayoutEffect(() => {
    const section = sectionRef.current
    const pin = pinRef.current
    if (!section || !pin || steps.length < 2) return

    const media = gsap.matchMedia()
    media.add('(min-width: 769px) and (prefers-reduced-motion: no-preference)', () => {
      const trigger = ScrollTrigger.create({
        trigger: section,
        start: 'top top+=96',
        end: 'bottom bottom',
        pin,
        scrub: true,
        invalidateOnRefresh: true,
        onUpdate: (self) => {
          const index = Math.min(steps.length - 1, Math.floor(self.progress * steps.length))
          setActiveIndex((current) => current === index ? current : index)
        },
      })

      return () => trigger.kill()
    })

    return () => media.revert()
  }, [steps.length])

  if (steps.length === 0) return null

  const activeStep = steps[activeIndex] ?? steps[0]
  if (!activeStep) return null
  const progress = ((activeIndex + 1) / steps.length) * 100

  return (
    <section
      ref={sectionRef}
      id="process"
      className="process-section"
      aria-labelledby="process-title"
    >
      <div className="section-shell">
        <header className="section-heading">
          <p className="section-kicker">Process</p>
          <h2 id="process-title">From footage to a finished story.</h2>
        </header>
        <div className="process-layout">
          <div ref={pinRef} className="process-pin" aria-live="polite">
            <span className="process-index">
              Step {String(activeIndex + 1).padStart(2, '0')} / {String(steps.length).padStart(2, '0')}
            </span>
            <h3>{activeStep.title}</h3>
            <p>{activeStep.description}</p>
            <div className="process-progress" aria-hidden="true">
              <span style={{ transform: `scaleX(${progress / 100})` }} />
            </div>
          </div>
          <ol className="process-stages">
            {steps.map((step, index) => (
              <li
                key={step.title}
                data-active={index === activeIndex}
                aria-current={index === activeIndex ? 'step' : undefined}
              >
                <span>{String(index + 1).padStart(2, '0')}</span>
                <h3>{step.title}</h3>
                <p>{step.description}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}
