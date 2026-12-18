import contentJson from '../data/content.json'
import type { ContentData } from '../data/content'

export function Showreel() {
  const { video, poster, caption } = (contentJson as ContentData).showreel
  if (!video) return null

  return (
    <section id="showreel" className="showreel-section" aria-labelledby="showreel-title">
      <div className="section-shell">
        <header className="section-heading">
          <p className="section-kicker">Showreel</p>
          <h2 id="showreel-title">A closer look at the edits.</h2>
        </header>
        <div className="showreel-frame">
          <video
            src={video}
            poster={poster ?? undefined}
            controls
            playsInline
            preload="metadata"
            aria-label="Stock-footage spec reel demonstration"
          />
        </div>
        {caption ? <p className="showreel-caption">{caption}</p> : null}
      </div>
    </section>
  )
}
