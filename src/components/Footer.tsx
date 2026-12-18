import { useState } from 'react'
import type { MouseEvent } from 'react'
import contentJson from '../data/content.json'
import type { ContentData } from '../data/content'
import { useLenisScrollTo } from '../hooks/useLenis'
import { useReducedMotion } from '../hooks/useReducedMotion'
import { availableNavigationItems } from '../lib/navigation'

const content = contentJson as ContentData
const loadedAt = new Date()
const currentYear = loadedAt.getFullYear()

export function Footer() {
  const [copyState, setCopyState] = useState<'idle' | 'copied' | 'failed'>('idle')
  const scrollToAnchor = useLenisScrollTo()
  const reducedMotion = useReducedMotion()
  const timestamp = `${loadedAt.toLocaleTimeString('en-GB', {
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: false,
  })}:00`

  const navigate = (event: MouseEvent<HTMLAnchorElement>, href: string) => {
    if (!document.querySelector(href)) return
    event.preventDefault()
    scrollToAnchor(href)
  }

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(content.profile.email)
      setCopyState('copied')
    } catch {
      setCopyState('failed')
    }
  }

  return (
    <footer className="site-footer">
      <div className="footer-shell">
        <div className="footer-primary">
          <a className="wordmark" href="#top" onClick={(event) => navigate(event, '#top')}>
            DRUXIMO
          </a>
          <p>Talking-head and short-form video editing.</p>
          <div className="footer-email-row">
            <a className="footer-email" href={`mailto:${content.profile.email}`}>
              {content.profile.email}
            </a>
            <button type="button" className="copy-email" onClick={copyEmail}>
              {copyState === 'copied' ? 'Copied' : 'Copy email'}
            </button>
            {copyState !== 'idle' ? (
              <span className="copy-email-status" role="status" aria-live="polite">
                {copyState === 'copied'
                  ? 'Email copied'
                  : 'Copy unavailable. Select the email address to copy it.'}
              </span>
            ) : null}
          </div>
        </div>

        <div className="footer-columns">
          <nav aria-label="Footer navigation">
            <h2>Explore</h2>
            <ul>
              {availableNavigationItems.map((item) => (
                <li key={item.href}>
                  <a href={item.href} onClick={(event) => navigate(event, item.href)}>
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h2>Services</h2>
            <ul>
              {content.services.slice(0, 4).map((service) => (
                <li key={service.title}>{service.title}</li>
              ))}
            </ul>
          </div>

          {Object.keys(content.socialLinks).length > 0 ? (
            <nav aria-label="Social links">
              <h2>Social</h2>
              <ul>
                {Object.entries(content.socialLinks).map(([label, href]) => (
                  <li key={label}>
                    <a href={href} target="_blank" rel="noreferrer">
                      {label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          ) : null}
        </div>

        <div className="footer-meta">
          <span>© {currentYear} DRUXIMO. All rights reserved.</span>
          <a href="#top" onClick={(event) => navigate(event, '#top')}>Back to top ↑</a>
        </div>
        {!reducedMotion ? (
          <span className="footer-timecode" aria-hidden="true">
            {timestamp}
          </span>
        ) : null}
      </div>
    </footer>
  )
}
