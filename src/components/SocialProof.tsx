import contentJson from '../data/content.json'
import type { ContentData } from '../data/content'

type Testimonial = ContentData['testimonials'][number] & {
  verified: true
  permissionGranted: true
}

interface ApprovedClient {
  name: string
  logo?: string
  verified: true
  permissionGranted: true
}

interface ApprovedMetric {
  label: string
  value: string | number
  source: string
  verified: true
  permissionGranted: true
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value)
}

function isTestimonial(value: unknown): value is Testimonial {
  if (!isRecord(value)) return false
  return (
    value.verified === true &&
    value.permissionGranted === true &&
    typeof value.name === 'string' &&
    value.name.trim().length > 0 &&
    typeof value.location === 'string' &&
    typeof value.context === 'string' &&
    typeof value.quote === 'string' &&
    value.quote.trim().length > 0
  )
}

function isClient(value: unknown): value is ApprovedClient {
  if (!isRecord(value)) return false
  return (
    value.verified === true &&
    value.permissionGranted === true &&
    typeof value.name === 'string' &&
    value.name.trim().length > 0 &&
    (value.logo === undefined || typeof value.logo === 'string')
  )
}

function isMetric(value: unknown): value is ApprovedMetric {
  if (!isRecord(value)) return false
  return (
    value.verified === true &&
    value.permissionGranted === true &&
    typeof value.label === 'string' &&
    value.label.trim().length > 0 &&
    (typeof value.value === 'string' || typeof value.value === 'number') &&
    typeof value.source === 'string' &&
    value.source.trim().length > 0
  )
}

export function SocialProof() {
  const content = contentJson as ContentData
  const clients = content.clients.filter(isClient)
  const testimonials = content.testimonials.filter(isTestimonial)
  const metrics = content.metrics.filter(isMetric)

  if (clients.length === 0 && testimonials.length === 0 && metrics.length === 0) return null

  return (
    <section className="social-proof-section" aria-labelledby="social-proof-title">
      <div className="section-shell">
        <header className="section-heading">
          <p className="section-kicker">Social proof</p>
          <h2 id="social-proof-title">Verified work and feedback.</h2>
        </header>

        {clients.length > 0 ? (
          <ul className="client-proof-grid" aria-label="Verified clients">
            {clients.map((client) => (
              <li key={client.name}>
                {client.logo ? (
                  <img src={client.logo} alt={client.name} loading="lazy" />
                ) : (
                  <span>{client.name}</span>
                )}
              </li>
            ))}
          </ul>
        ) : null}

        {testimonials.length > 0 ? (
          <div className="testimonials-grid">
            {testimonials.map((testimonial) => (
              <figure key={`${testimonial.name}-${testimonial.context}`}>
                <blockquote>{testimonial.quote}</blockquote>
                <figcaption>
                  <strong>{testimonial.name}</strong>
                  <span>{testimonial.context} · {testimonial.location}</span>
                </figcaption>
              </figure>
            ))}
          </div>
        ) : null}

        {metrics.length > 0 ? (
          <ul className="verified-metrics">
            {metrics.map((metric) => (
              <li key={`${metric.label}-${metric.source}`}>
                <strong>{metric.value}</strong>
                <span>{metric.label}</span>
                <small>Source: {metric.source}</small>
              </li>
            ))}
          </ul>
        ) : null}
      </div>
    </section>
  )
}
