import { useEffect, useRef, useState } from 'react'
import { gsap } from 'gsap'
import contentJson from '../data/content.json'
import type { ContentData } from '../data/content'
import { useLenisScrollTo } from '../hooks/useLenis'
import { useReducedMotion } from '../hooks/useReducedMotion'
import { SafeVideo } from './SafeVideo'
import { FrameGuides } from './FrameGuides'

export function Hero() {
  const content = contentJson as ContentData
  const sectionRef = useRef<HTMLElement>(null)
  const headlineRef = useRef<HTMLHeadingElement>(null)
  const descriptionRef = useRef<HTMLParagraphElement>(null)
  const actionsRef = useRef<HTMLDivElement>(null)
  const proofRef = useRef<HTMLDivElement>(null)
  const mediaRef = useRef<HTMLDivElement>(null)
  const magneticRef = useRef<HTMLDivElement>(null)
  const [countdown, setCountdown] = useState<number | null>(null)
  const [guidesActive, setGuidesActive] = useState(false)
  const [muted, setMuted] = useState(true)
  const reducedMotion = useReducedMotion()
  const scrollToAnchor = useLenisScrollTo()

  const hasVideo = Boolean(content.hero.video)
  const hasAudio = content.hero.audioAvailable
  const hasPoster = Boolean(content.hero.poster)
  const hasMedia = hasVideo || hasPoster
  const showreelAvailable = Boolean(content.showreel.video && content.showreel.poster)
  const workAvailable = content.projects.some((project) => project.video && project.poster)
  const secondaryTarget = showreelAvailable
    ? '#showreel'
    : workAvailable
      ? '#work'
      : hasMedia
        ? '#hero-reel'
        : null

  useEffect(() => {
    if (reducedMotion || !sectionRef.current) {
      setCountdown(null)
      setGuidesActive(hasMedia)
      return
    }

    const context = gsap.context(() => {
      const timeline = gsap.timeline()
      timeline
        .call(() => setCountdown(3), [], 0.3)
        .call(() => setCountdown(2), [], 0.6)
        .call(() => setCountdown(1), [], 0.9)
        .call(() => setCountdown(null), [], 1.2)

      const words = headlineRef.current?.querySelectorAll('.hero-word')
      if (words?.length) {
        timeline.fromTo(
          words,
          { yPercent: 100, opacity: 0 },
          {
            yPercent: 0,
            opacity: 1,
            duration: 0.7,
            stagger: 0.09,
            ease: 'cubic-bezier(0.16, 1, 0.3, 1)',
            clearProps: 'transform,opacity',
          },
          1.2,
        )
      }

      if (mediaRef.current) {
        timeline.fromTo(
          mediaRef.current,
          { clipPath: 'inset(0 49% 0 49%)' },
          {
            clipPath: 'inset(0 0% 0 0%)',
            duration: 1.2,
            ease: 'cubic-bezier(0.16, 1, 0.3, 1)',
            onComplete: () => setGuidesActive(true),
          },
          1.6,
        )
      }

      const finalElements = [
        descriptionRef.current,
        proofRef.current,
        actionsRef.current,
      ].filter((element) => element !== null)
      if (finalElements.length) {
        timeline.fromTo(
          finalElements,
          { y: 12, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.6,
            stagger: 0.1,
            ease: 'cubic-bezier(0.16, 1, 0.3, 1)',
            clearProps: 'transform,opacity',
          },
          2.2,
        )
      }
    }, sectionRef)

    return () => context.revert()
  }, [hasMedia, reducedMotion])

  useEffect(() => {
    const button = magneticRef.current
    const finePointer = window.matchMedia('(min-width: 769px) and (pointer: fine)')
    if (!button || reducedMotion || !finePointer.matches) return

    const moveX = gsap.quickTo(button, 'x', { duration: 0.4, ease: 'power3.out' })
    const moveY = gsap.quickTo(button, 'y', { duration: 0.4, ease: 'power3.out' })
    const handlePointerMove = (event: PointerEvent) => {
      const bounds = button.getBoundingClientRect()
      moveX(Math.max(-8, Math.min(8, (event.clientX - bounds.left - bounds.width / 2) * 0.12)))
      moveY(Math.max(-8, Math.min(8, (event.clientY - bounds.top - bounds.height / 2) * 0.12)))
    }
    const reset = () => {
      moveX(0)
      moveY(0)
    }

    button.addEventListener('pointermove', handlePointerMove)
    button.addEventListener('pointerleave', reset)
    return () => {
      button.removeEventListener('pointermove', handlePointerMove)
      button.removeEventListener('pointerleave', reset)
      gsap.killTweensOf(button)
    }
  }, [reducedMotion])

  const words = content.hero.headline.split(/\s+/)
  const availability =
    content.profile.availability?.trim() || 'Taking on talking-head work'

  return (
    <section ref={sectionRef} id="hero" className="hero" aria-labelledby="hero-title">
      <div className={`hero-shell${hasMedia ? ' hero-shell--with-media' : ''}`}>
        <div className="hero-copy">
          <div className="hero-status">
            <span className="rec-indicator" aria-hidden="true" />
            <span>REC</span>
            {countdown !== null ? (
              <span className="hero-countdown" aria-hidden="true">
                0{countdown}
              </span>
            ) : null}
            <span className="hero-status-divider" aria-hidden="true" />
            <span>{availability}</span>
          </div>

          <h1 ref={headlineRef} id="hero-title" className="hero-headline">
            {words.map((word, index) => (
              <span className="hero-word-mask" key={`${word}-${index}`}>
                <span className="hero-word">{word}</span>
              </span>
            ))}
          </h1>

          <p ref={descriptionRef} className="hero-description">
            {content.hero.description}
          </p>

          <div ref={actionsRef} className="hero-actions">
            <div ref={magneticRef} className="hero-magnetic-wrap">
              <a className="button button--primary" href={`mailto:${content.profile.email}`}>
                {content.hero.primaryCta}
              </a>
            </div>
            {secondaryTarget ? (
              <a
                className="button button--secondary"
                href={secondaryTarget}
                onClick={(event) => {
                  if (!document.querySelector(secondaryTarget)) return
                  event.preventDefault()
                  scrollToAnchor(secondaryTarget)
                }}
              >
                {content.hero.secondaryCta}
              </a>
            ) : null}
          </div>
        </div>

        {hasMedia ? (
          <div ref={mediaRef} id="hero-reel" className="hero-media">
            {hasVideo ? (
              <SafeVideo
                src={content.hero.video}
                poster={content.hero.poster}
                title="Licensed stock-footage demo clip"
                className="hero-reel-video"
                controls={false}
                loop
                muted={muted}
                autoPlay
                playsInline
                preload="metadata"
              />
            ) : (
              <img
                className="hero-reel-poster"
                src={content.hero.poster ?? undefined}
                alt="Licensed stock footage used for the talking-head demo"
                width="1600"
                height="900"
                loading="eager"
                fetchPriority="high"
              />
            )}
            <FrameGuides active={guidesActive} />
            {content.hero.sample ? (
              <span className="demo-media-label">Stock footage · spec demo</span>
            ) : null}
            {hasVideo && hasAudio ? (
              <button
                type="button"
                className="hero-mute-toggle"
                aria-label={muted ? 'Unmute reel' : 'Mute reel'}
                onClick={() => setMuted((current) => !current)}
              >
                {muted ? 'Sound off' : 'Sound on'}
              </button>
            ) : null}
          </div>
        ) : null}

        <div
          ref={proofRef}
          className="hero-proof"
          role="list"
          aria-label="Verified professional information"
        >
          <span role="listitem">{content.profile.experienceYears} years editing</span>
          <span role="listitem">{content.profile.location}</span>
          <span role="listitem">Talking-head specialist</span>
        </div>
      </div>
    </section>
  )
}
