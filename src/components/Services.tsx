import contentJson from '../data/content.json'
import type { ContentData } from '../data/content'

export function Services() {
  const services = (contentJson as ContentData).services
  if (services.length === 0) return null

  return (
    <section id="services" className="services-section" aria-labelledby="services-title">
      <div className="section-shell">
        <header className="section-heading">
          <p className="section-kicker">Services</p>
          <h2 id="services-title">Editing support for clear, engaging content.</h2>
        </header>
        <div className="services-grid">
          {services.map((service, index) => (
            <article key={service.title}>
              <span>{String(index + 1).padStart(2, '0')}</span>
              <h3>{service.title}</h3>
              <p>{service.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
