import { useEffect, useRef, useState } from 'react'
import type { CSSProperties } from 'react'
import contentJson from '../data/content.json'
import type { ContentData } from '../data/content'

export function CaseStudy() {
  const { rawVideo, finalVideo, objective, explanation } = (contentJson as ContentData).caseStudy
  const rawRef = useRef<HTMLVideoElement>(null)
  const finalRef = useRef<HTMLVideoElement>(null)
  const [reveal, setReveal] = useState(50)
  const [duration, setDuration] = useState(0)
  const [currentTime, setCurrentTime] = useState(0)
  const [isPlaying, setIsPlaying] = useState(false)
  const [mediaError, setMediaError] = useState<string | null>(null)

  useEffect(
    () => () => {
      rawRef.current?.pause()
      finalRef.current?.pause()
    },
    [],
  )

  if (!rawVideo || !finalVideo) return null

  const updateDuration = () => {
    const raw = rawRef.current
    const final = finalRef.current
    if (!raw || !final) return
    if (raw.readyState < 1 || final.readyState < 1) return

    if (!Number.isFinite(raw.duration) || !Number.isFinite(final.duration)) {
      reportMediaError('The comparison video duration could not be read.')
      return
    }

    setDuration(Math.min(raw.duration, final.duration))
    setMediaError(null)
  }

  const syncToRawTime = () => {
    const raw = rawRef.current
    const final = finalRef.current
    if (!raw || !final) return

    const nextTime = Math.min(raw.currentTime, duration || raw.currentTime)
    setCurrentTime(nextTime)
    if (Math.abs(final.currentTime - nextTime) > 0.1) {
      final.currentTime = nextTime
    }
  }

  const seekComparison = (time: number) => {
    if (!rawRef.current || !finalRef.current) return
    rawRef.current.currentTime = time
    finalRef.current.currentTime = time
    setCurrentTime(time)
  }

  const togglePlayback = async () => {
    const raw = rawRef.current
    const final = finalRef.current
    if (!raw || !final || duration <= 0) return

    if (!raw.paused || !final.paused) {
      raw.pause()
      final.pause()
      setIsPlaying(false)
      return
    }

    setMediaError(null)
    try {
      await Promise.all([raw.play(), final.play()])
      setIsPlaying(true)
    } catch {
      raw.pause()
      final.pause()
      setIsPlaying(false)
      setMediaError('The comparison videos could not be played. Check the media files and try again.')
    }
  }

  const stopPlayback = () => {
    rawRef.current?.pause()
    finalRef.current?.pause()
    setIsPlaying(false)
  }

  const reportMediaError = (message: string) => {
    stopPlayback()
    setMediaError(message)
  }

  const comparisonStyle = {
    '--comparison-position': `${reveal}%`,
  } as CSSProperties

  return (
    <section id="case-study" className="case-study-section" aria-labelledby="case-study-title">
      <div className="section-shell">
        <header className="section-heading">
          <p className="section-kicker">Before / after</p>
          <h2 id="case-study-title">The edit changes the experience.</h2>
        </header>

        {objective ? <p className="case-study-objective">{objective}</p> : null}
        <div
          className="case-study-comparison"
          style={comparisonStyle}
          role="group"
          aria-label="Compare raw footage with the final edit"
        >
          <video
            ref={rawRef}
            className="case-study-raw"
            src={rawVideo}
            muted
            playsInline
            preload="metadata"
            aria-label="Raw footage"
            onLoadedMetadata={updateDuration}
            onTimeUpdate={syncToRawTime}
            onSeeking={syncToRawTime}
            onEnded={stopPlayback}
            onError={() => reportMediaError('The raw comparison video could not be loaded.')}
          />
          <div className="case-study-final" aria-hidden="true">
            <video
              ref={finalRef}
              src={finalVideo}
              playsInline
              preload="metadata"
              onLoadedMetadata={updateDuration}
              onEnded={stopPlayback}
              onError={() => reportMediaError('The final comparison video could not be loaded.')}
            />
          </div>
          <span className="case-study-divider" aria-hidden="true" />
          <span className="case-study-label case-study-label--raw">Raw</span>
          <span className="case-study-label case-study-label--final">Final</span>
        </div>

        <div className="case-study-controls">
          <button
            className="case-study-play"
            type="button"
            disabled={duration <= 0 || mediaError !== null}
            aria-label={isPlaying ? 'Pause comparison' : 'Play comparison'}
            onClick={() => void togglePlayback()}
          >
            {isPlaying ? 'Pause' : 'Play'}
          </button>
          <label className="case-study-scrubber">
            <span className="sr-only">Scrub comparison</span>
            <input
              type="range"
              min="0"
              max={duration || 0}
              step="0.1"
              value={Math.min(currentTime, duration || 0)}
              disabled={duration <= 0}
              onChange={(event) => seekComparison(Number(event.currentTarget.value))}
            />
          </label>
          <label className="case-study-reveal">
            <span>Reveal final edit</span>
            <input
              type="range"
              min="0"
              max="100"
              value={reveal}
              onChange={(event) => setReveal(Number(event.currentTarget.value))}
              aria-valuetext={`${reveal}% final edit`}
            />
          </label>
        </div>
        {mediaError ? <p className="case-study-error" role="alert">{mediaError}</p> : null}
        {explanation ? <p className="case-study-explanation">{explanation}</p> : null}
      </div>
    </section>
  )
}
