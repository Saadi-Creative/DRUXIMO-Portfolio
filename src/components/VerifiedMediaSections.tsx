import contentJson from '../data/content.json'
import type { ContentData } from '../data/content'
import { SafeVideo } from './SafeVideo'

export function VerifiedMediaSections() {
  const content = contentJson as ContentData
  const showreel = content.showreel.video && content.showreel.poster
    ? content.showreel
    : null
  const projects = content.projects.filter((project) => project.video && project.poster)
  const reels = content.reels.filter((reel) => reel.video && reel.poster)
  const caseStudy = content.caseStudy.rawVideo && content.caseStudy.finalVideo
    ? content.caseStudy
    : null

  return (
    <>
      {showreel ? (
        <section id="showreel" aria-label="Showreel">
          <SafeVideo
            src={showreel.video}
            poster={showreel.poster}
            title="Stand-in showreel"
            preload="none"
          />
        </section>
      ) : null}

      {projects.length > 0 ? (
        <section id="work" aria-label="Selected work">
          {projects.map((project) => (
            <article key={project.slug}>
              <SafeVideo
                src={project.video}
                poster={project.poster}
                title={project.name}
                controls={false}
                muted
                preload="none"
              />
              <h2>{project.name}</h2>
            </article>
          ))}
        </section>
      ) : null}

      {reels.length > 0 ? (
        <section id="reels" aria-label="Short-form reels">
          {reels.map((reel) => (
            <article key={reel.slug}>
              <SafeVideo
                src={reel.video}
                poster={reel.poster}
                title={reel.name}
                controls
                preload="none"
              />
              <h2>{reel.name}</h2>
            </article>
          ))}
        </section>
      ) : null}

      {caseStudy ? (
        <section id="case-study" aria-label="Raw to final case study">
          <SafeVideo
            src={caseStudy.rawVideo}
            poster={null}
            title="Raw talking-head footage"
            preload="none"
          />
          <SafeVideo
            src={caseStudy.finalVideo}
            poster={null}
            title="Final edited talking-head footage"
            preload="none"
          />
        </section>
      ) : null}
    </>
  )
}
