import { useLayoutEffect, useRef, useState } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import contentJson from '../data/content.json'
import type { ContentData } from '../data/content'

interface EditingStage {
  title: string
  description?: string
  timecode?: string
}

function isEditingStage(value: unknown): value is EditingStage {
  if (typeof value !== 'object' || value === null || Array.isArray(value)) return false
  const stage = value as Record<string, unknown>
  return (
    typeof stage.title === 'string' &&
    (stage.description === undefined || typeof stage.description === 'string') &&
    (stage.timecode === undefined || typeof stage.timecode === 'string')
  )
}

gsap.registerPlugin(ScrollTrigger)

export function EditingTimeline() {
  const timeline = (contentJson as ContentData).caseStudy.timeline
  const stages = timeline.filter(isEditingStage)
  const sectionRef = useRef<HTMLElement>(null)
  const pinRef = useRef<HTMLDivElement>(null)
  const [activeIndex, setActiveIndex] = useState(0)

  useLayoutEffect(() => {
    if (stages.length !== timeline.length) {
      console.error('Invalid editing timeline data: each stage must have a title.')
    }
  }, [stages.length, timeline.length])

  useLayoutEffect(() => {
    const section = sectionRef.current
    const pin = pinRef.current
    if (!section || !pin || stages.length < 2) return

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
          const index = Math.min(stages.length - 1, Math.floor(self.progress * stages.length))
          setActiveIndex((current) => current === index ? current : index)
        },
      })

      return () => trigger.kill()
    })

    return () => media.revert()
  }, [stages.length])

  if (stages.length === 0) return null

  const activeStage = stages[activeIndex]
  const progress = ((activeIndex + 1) / stages.length) * 100

  return (
    <section
      ref={sectionRef}
      id="editing-timeline"
      className="editing-timeline-section"
      aria-labelledby="editing-timeline-title"
    >
      <div className="section-shell">
        <header className="section-heading">
          <p className="section-kicker">Editing stages</p>
          <h2 id="editing-timeline-title">Built one deliberate decision at a time.</h2>
        </header>
        <div className="editing-timeline-layout">
          <div ref={pinRef} className="editing-timeline-pin" aria-live="polite">
            <p className="timeline-current-index">
              Stage {String(activeIndex + 1).padStart(2, '0')} / {String(stages.length).padStart(2, '0')}
            </p>
            <h3>{activeStage.title}</h3>
            {activeStage.description ? <p>{activeStage.description}</p> : null}
            {activeStage.timecode ? <span>{activeStage.timecode}</span> : null}
            <div className="timeline-progress" aria-hidden="true">
              <span style={{ transform: `scaleX(${progress / 100})` }} />
            </div>
          </div>
          <ol className="editing-timeline-stages">
            {stages.map((stage, index) => (
              <li
                key={`${stage.title}-${index}`}
                data-active={index === activeIndex}
                aria-current={index === activeIndex ? 'step' : undefined}
              >
                <span className="timeline-stage-index">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <h3>{stage.title}</h3>
                {stage.description ? <p>{stage.description}</p> : null}
                {stage.timecode ? <span className="timeline-stage-time">{stage.timecode}</span> : null}
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}
