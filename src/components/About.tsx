import { useState } from 'react'
import contentJson from '../data/content.json'
import type { ContentData } from '../data/content'

export function About() {
  const content = contentJson as ContentData
  const { profile, hero } = content
  const [headshotFailed, setHeadshotFailed] = useState(false)
  const monogram = profile.name
    .trim()
    .split(/\s+/)
    .map((word) => word[0])
    .slice(0, 2)
    .join('')
    .toUpperCase()

  return (
    <section id="about" className="about-section" aria-labelledby="about-title">
      <div className="section-shell">
        <div className="about-grid">
          <div className="about-copy">
            <header className="about-heading">
              <p className="section-kicker">About</p>
              <h2 id="about-title">Clear edits. Strong stories. Intentional pacing.</h2>
            </header>
            <p>{hero.description}</p>
            <dl className="about-details">
              <div>
                <dt>Experience</dt>
                <dd>{profile.experienceYears} years, since {profile.experienceStarted}</dd>
              </div>
              <div>
                <dt>Specialism</dt>
                <dd>{profile.title}</dd>
              </div>
              <div>
                <dt>Location</dt>
                <dd>{profile.location}</dd>
              </div>
            </dl>
          </div>
          <div className="about-profile">
            <div className="about-portrait">
              {profile.headshot && !headshotFailed ? (
                <img
                  src={profile.headshot}
                  alt={`Portrait of ${profile.name}`}
                  width="640"
                  height="800"
                  loading="lazy"
                  onError={() => setHeadshotFailed(true)}
                />
              ) : (
                <div className="about-monogram" role="img" aria-label={`${profile.name} monogram`}>
                  {monogram}
                </div>
              )}
            </div>
            {profile.software.length > 0 ? (
              <div className="about-tools">
                <p className="section-kicker">Tools</p>
                <ul className="tools-strip">
                  {profile.software.map((tool) => <li key={tool}>{tool}</li>)}
                </ul>
              </div>
            ) : null}
          </div>
        </div>
      </div>
    </section>
  )
}
