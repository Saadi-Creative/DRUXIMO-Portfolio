import contentJson from '../data/content.json'
import type { ContentData } from '../data/content'

export function ProcessSection() {
  const content = contentJson as ContentData
  if (content.process.length === 0) return null

  return (
    <section id="process" className="process-section" aria-labelledby="process-title">
      <div className="section-shell">
        <header className="section-heading">
          <p className="section-kicker">Process</p>
          <h2 id="process-title">From footage to a finished story.</h2>
        </header>
        <ol className="process-grid">
          {content.process.map((step, index) => (
            <li key={step.title}>
              <span className="process-index">0{index + 1}</span>
              <h3>{step.title}</h3>
              <p>{step.description}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}

export function AboutSection() {
  const content = contentJson as ContentData

  return (
    <section id="about" className="about-section" aria-labelledby="about-title">
      <div className="section-shell about-grid">
        <header className="about-heading">
          <p className="section-kicker">About</p>
          <h2 id="about-title">Clear edits. Strong stories. Intentional pacing.</h2>
        </header>
        <div className="about-copy">
          <p>
            DRUXIMO is a talking-head and short-form video editor with 6 years of
            editing experience, based in Pakistan.
          </p>
          <dl className="about-details">
            <div>
              <dt>Experience</dt>
              <dd>6 years, since 2020</dd>
            </div>
            <div>
              <dt>Specialism</dt>
              <dd>Talking-head and short-form editing</dd>
            </div>
            {content.profile.software.length > 0 ? (
              <div>
                <dt>Software</dt>
                <dd>{content.profile.software.join(', ')}</dd>
              </div>
            ) : null}
          </dl>
        </div>
      </div>
    </section>
  )
}

export function ServicesSection() {
  const content = contentJson as ContentData
  if (content.services.length === 0) return null

  return (
    <section className="services-section" aria-labelledby="services-title">
      <div className="section-shell">
        <header className="section-heading">
          <p className="section-kicker">Services</p>
          <h2 id="services-title">Editing support for clear, engaging content.</h2>
        </header>
        <div className="services-grid">
          {content.services.map((service, index) => (
            <article key={service.title}>
              <span>0{index + 1}</span>
              <h3>{service.title}</h3>
              <p>{service.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export function TestimonialsSection() {
  const content = contentJson as ContentData
  if (content.testimonials.length === 0) return null

  return (
    <section className="testimonials-section" aria-labelledby="testimonials-title">
      <div className="section-shell">
        <header className="section-heading">
          <p className="section-kicker">Client feedback</p>
          <h2 id="testimonials-title">What clients say.</h2>
        </header>
        <div className="testimonials-grid">
          {content.testimonials.map((testimonial) => (
            <figure key={`${testimonial.name}-${testimonial.context}`}>
              <blockquote>{testimonial.quote}</blockquote>
              <figcaption>
                <strong>{testimonial.name}</strong>
                <span>{testimonial.context} · {testimonial.location}</span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  )
}

export function ContactSection() {
  const content = contentJson as ContentData
  const email = content.contact.email || content.profile.email

  return (
    <section id="contact" className="contact-section" aria-labelledby="contact-title">
      <div className="section-shell contact-grid">
        <header className="contact-heading">
          <p className="section-kicker">Start a project</p>
          <h2 id="contact-title">Have footage that needs a sharper story?</h2>
        </header>
        <div className="contact-copy">
          <p>
            Send the project format, brief, and any footage details to discuss
            editing requirements and turnaround.
          </p>
          <a className="button button--primary" href={`mailto:${email}`}>
            Email {email}
          </a>
          <dl className="contact-details">
            <div>
              <dt>Response</dt>
              <dd>{content.contact.expectedResponseTime}</dd>
            </div>
            <div>
              <dt>Turnaround</dt>
              <dd>{content.contact.turnaroundPolicy}</dd>
            </div>
          </dl>
        </div>
      </div>
    </section>
  )
}
