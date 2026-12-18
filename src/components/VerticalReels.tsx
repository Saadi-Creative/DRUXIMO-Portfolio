import { useEffect, useRef, useState } from 'react'
import type { KeyboardEvent, PointerEvent } from 'react'
import contentJson from '../data/content.json'
import type { ContentData } from '../data/content'

type Reel = ContentData['reels'][number]

export function VerticalReels() {
  const reels = (contentJson as ContentData).reels.filter((reel) => Boolean(reel.video))
  const trackRef = useRef<HTMLDivElement>(null)
  const cardRefs = useRef<Array<HTMLElement | null>>([])
  const activeVideoRef = useRef<HTMLVideoElement | null>(null)
  const dragRef = useRef({ active: false, pointerId: -1, startX: 0, scrollLeft: 0 })
  const [activeIndex, setActiveIndex] = useState(0)

  useEffect(() => {
    const track = trackRef.current
    if (!track || !('IntersectionObserver' in window)) return

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.intersectionRatio >= 0.6) return
          const video = entry.target.querySelector('video')
          if (video && !video.paused) video.pause()
        })
      },
      { root: track, threshold: [0, 0.6, 1] },
    )

    cardRefs.current.forEach((card) => {
      if (card) observer.observe(card)
    })
    return () => observer.disconnect()
  }, [reels.length])

  if (reels.length === 0) return null

  const scrollToReel = (index: number) => {
    const track = trackRef.current
    const card = cardRefs.current[index]
    if (!track || !card) return

    const left = track.scrollLeft + card.getBoundingClientRect().left - track.getBoundingClientRect().left
    track.scrollTo({
      left,
      behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth',
    })
    setActiveIndex(index)
  }

  const updateActiveIndex = () => {
    const track = trackRef.current
    if (!track) return

    const trackCenter = track.scrollLeft + track.clientWidth / 2
    let nearestIndex = 0
    let nearestDistance = Number.POSITIVE_INFINITY
    cardRefs.current.forEach((card, index) => {
      if (!card) return
      const cardCenter = card.offsetLeft + card.clientWidth / 2
      const distance = Math.abs(trackCenter - cardCenter)
      if (distance < nearestDistance) {
        nearestDistance = distance
        nearestIndex = index
      }
    })
    setActiveIndex((current) => current === nearestIndex ? current : nearestIndex)
  }

  const handleTrackKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (
      event.target instanceof Element &&
      event.target.closest('video, button, a, input, textarea, select')
    ) {
      return
    }
    if (event.key === 'ArrowRight' && activeIndex < reels.length - 1) {
      event.preventDefault()
      scrollToReel(activeIndex + 1)
    } else if (event.key === 'ArrowLeft' && activeIndex > 0) {
      event.preventDefault()
      scrollToReel(activeIndex - 1)
    }
  }

  const beginDrag = (event: PointerEvent<HTMLDivElement>) => {
    if (event.pointerType !== 'mouse' || event.button !== 0) return
    if (
      event.target instanceof Element &&
      event.target.closest('video, button, a')
    ) {
      return
    }

    const track = event.currentTarget
    dragRef.current = {
      active: true,
      pointerId: event.pointerId,
      startX: event.clientX,
      scrollLeft: track.scrollLeft,
    }
    track.setPointerCapture(event.pointerId)
    track.dataset.dragging = 'true'
  }

  const moveDrag = (event: PointerEvent<HTMLDivElement>) => {
    const drag = dragRef.current
    if (!drag.active || drag.pointerId !== event.pointerId) return
    event.preventDefault()
    event.currentTarget.scrollLeft = drag.scrollLeft - (event.clientX - drag.startX)
  }

  const endDrag = (event: PointerEvent<HTMLDivElement>) => {
    const drag = dragRef.current
    if (!drag.active || drag.pointerId !== event.pointerId) return
    dragRef.current.active = false
    event.currentTarget.dataset.dragging = 'false'
    if (event.currentTarget.hasPointerCapture(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId)
    }
  }

  const activateVideo = (video: HTMLVideoElement) => {
    if (activeVideoRef.current && activeVideoRef.current !== video) {
      activeVideoRef.current.pause()
    }
    activeVideoRef.current = video
  }

  const clearActiveVideo = (video: HTMLVideoElement) => {
    if (activeVideoRef.current === video) activeVideoRef.current = null
  }

  return (
    <section id="reels" className="vertical-reels-section" aria-labelledby="reels-title">
      <div className="section-shell">
        <header className="section-heading">
          <p className="section-kicker">Short-form</p>
          <h2 id="reels-title">Made to move at a vertical pace.</h2>
        </header>
        <div className="vertical-reels-controls" role="group" aria-label="Reel controls">
          <button
            type="button"
            className="reel-step"
            aria-label="Previous reel"
            disabled={activeIndex === 0}
            onClick={() => scrollToReel(activeIndex - 1)}
          >
            Previous
          </button>
          <span aria-live="polite">
            {activeIndex + 1} / {reels.length}
          </span>
          <button
            type="button"
            className="reel-step"
            aria-label="Next reel"
            disabled={activeIndex === reels.length - 1}
            onClick={() => scrollToReel(activeIndex + 1)}
          >
            Next
          </button>
        </div>
        <div
          ref={trackRef}
          className="vertical-reels-track"
          role="region"
          aria-label="Vertical video reels"
          aria-roledescription="carousel"
          aria-keyshortcuts="ArrowLeft ArrowRight"
          tabIndex={0}
          data-dragging="false"
          onKeyDown={handleTrackKeyDown}
          onScroll={updateActiveIndex}
          onPointerDown={beginDrag}
          onPointerMove={moveDrag}
          onPointerUp={endDrag}
          onPointerCancel={endDrag}
          onLostPointerCapture={endDrag}
        >
          {reels.map((reel: Reel, index) => (
            <article
              className="vertical-reel-card"
              key={reel.slug}
              ref={(element) => {
                cardRefs.current[index] = element
              }}
              role="group"
              aria-roledescription="slide"
              aria-label={`${index + 1} of ${reels.length}: ${reel.name}`}
            >
              <div className="vertical-reel-frame">
                <video
                  src={reel.video ?? undefined}
                  poster={reel.poster ?? undefined}
                  controls
                  playsInline
                  preload="none"
                  aria-label={reel.name}
                  onPlay={(event) => activateVideo(event.currentTarget)}
                  onPause={(event) => clearActiveVideo(event.currentTarget)}
                />
              </div>
              <div className="vertical-reel-meta">
                <h3>{reel.name}</h3>
                {reel.sample ? <p className="reel-credit">Stock-footage spec edit</p> : null}
                {reel.creator ? <p>Creator: {reel.creator}</p> : null}
                {reel.source ? <p>Source: {reel.source}</p> : null}
                {reel.license ? <p>License: {reel.license}</p> : null}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
