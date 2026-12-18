import contentJson from '../data/content.json'

export function Audience() {
  const audiences = contentJson.audiences
  if (audiences.length === 0) return null

  return (
    <section id="audience" className="audience-section" aria-labelledby="audience-title">
      <div className="section-shell">
        <header className="section-heading">
          <p className="section-kicker">Who I work with</p>
          <h2 id="audience-title">Editing for people with a story to tell.</h2>
        </header>
        <div className="audience-grid">
          {audiences.map((audience, index) => (
            <article key={audience.name}>
              <span>{String(index + 1).padStart(2, '0')}</span>
              <h3>{audience.name}</h3>
              <p>{audience.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
