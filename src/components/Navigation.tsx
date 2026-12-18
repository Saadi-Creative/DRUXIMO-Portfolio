import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import type { CSSProperties, MouseEvent } from 'react'
import content from '../data/content.json'
import type { ThemeName } from '../hooks/useTheme'
import { useLenisScrollTo } from '../hooks/useLenis'
import { useScrollSpy } from '../hooks/useScrollSpy'
import { availableNavigationItems } from '../lib/navigation'
import { ThemeSwitcher } from './ThemeSwitcher'

interface NavigationProps {
  theme: ThemeName
  onThemeChange: (theme: ThemeName) => void
}

export function Navigation({ theme, onThemeChange }: NavigationProps) {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const menuRef = useRef<HTMLDivElement>(null)
  const menuButtonRef = useRef<HTMLButtonElement>(null)
  const sheetCloseButtonRef = useRef<HTMLButtonElement>(null)
  const navLinksRef = useRef<HTMLDivElement>(null)
  const indicatorRef = useRef<HTMLSpanElement>(null)
  const scrollToAnchor = useLenisScrollTo()
  const sectionIds = useMemo(
    () => availableNavigationItems.map((item) => item.href.slice(1)),
    [],
  )
  const activeSection = useScrollSpy(sectionIds)

  const updateIndicator = useCallback(() => {
    const activeLink = navLinksRef.current?.querySelector<HTMLAnchorElement>(
      `[href="#${activeSection}"]`,
    )
    const navLinks = navLinksRef.current
    const indicator = indicatorRef.current
    if (!activeLink || !navLinks || !indicator) {
      if (indicator) indicator.style.width = '0px'
      return
    }

    const linkRect = activeLink.getBoundingClientRect()
    const navRect = navLinks.getBoundingClientRect()
    indicator.style.width = `${linkRect.width}px`
    indicator.style.transform = `translateX(${linkRect.left - navRect.left}px)`
  }, [activeSection])

  useEffect(() => {
    const updateScrolledState = () => setScrolled(window.scrollY > 40)
    updateScrolledState()
    window.addEventListener('scroll', updateScrolledState, { passive: true })
    return () => window.removeEventListener('scroll', updateScrolledState)
  }, [])

  useEffect(() => {
    updateIndicator()
    window.addEventListener('resize', updateIndicator, { passive: true })
    return () => window.removeEventListener('resize', updateIndicator)
  }, [updateIndicator])

  useEffect(() => {
    if (!open) return

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    menuRef.current?.querySelector<HTMLElement>('a, button')?.focus()

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpen(false)
        menuButtonRef.current?.focus()
        return
      }

      if (event.key !== 'Tab' || !menuRef.current) return
      const focusable = Array.from(
        menuRef.current.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled])',
        ),
      )
      if (focusable.length === 0) return

      const first = focusable[0]
      const last = focusable[focusable.length - 1]
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault()
        last.focus()
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault()
        first.focus()
      }
    }

    document.addEventListener('keydown', handleKeyDown)
    return () => {
      document.body.style.overflow = previousOverflow
      document.removeEventListener('keydown', handleKeyDown)
    }
  }, [open])

  const closeMenu = () => {
    setOpen(false)
    window.requestAnimationFrame(() => menuButtonRef.current?.focus())
  }

  const navigate = (event: MouseEvent<HTMLAnchorElement>, href: string) => {
    if (!document.querySelector(href)) return
    event.preventDefault()
    scrollToAnchor(href)
    if (open) closeMenu()
  }

  return (
    <header className="site-header" data-scrolled={scrolled}>
      <nav className="nav-shell" aria-label="Primary navigation">
        <a
          className="wordmark"
          href="#top"
          aria-label="DRUXIMO home"
          onClick={(event) => navigate(event, '#top')}
        >
          DRUXIMO
        </a>

        <div ref={navLinksRef} className="nav-links">
          {availableNavigationItems.map((item) => (
            <a
              key={item.label}
              href={item.href}
              aria-current={activeSection === item.href.slice(1) ? 'location' : undefined}
              onClick={(event) => navigate(event, item.href)}
            >
              {item.label}
            </a>
          ))}
          <span ref={indicatorRef} className="nav-active-indicator" aria-hidden="true" />
        </div>

        <div className="nav-actions">
          <div className="desktop-theme-switcher">
            <ThemeSwitcher
              theme={theme}
              onChange={onThemeChange}
              id="desktop-theme"
            />
          </div>
          <a className="nav-email" href={`mailto:${content.profile.email}`}>
            {content.profile.email}
          </a>
          <a className="button button--primary nav-cta" href={`mailto:${content.profile.email}`}>
            Start a project
          </a>
          <button
            ref={menuButtonRef}
            type="button"
            className="menu-button"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? 'Close navigation menu' : 'Open navigation menu'}
            onClick={() => setOpen((current) => !current)}
          >
            <span />
            <span />
          </button>
        </div>
      </nav>

      {open ? (
        <div
          id="mobile-menu"
          ref={menuRef}
          className="mobile-menu"
          role="dialog"
          aria-modal="true"
          aria-label="Navigation menu"
        >
          <div className="mobile-menu-top">
            <a className="wordmark" href="#top" onClick={(event) => navigate(event, '#top')}>
              DRUXIMO
            </a>
            <button
              ref={sheetCloseButtonRef}
              type="button"
              className="menu-button menu-button--sheet"
              aria-expanded="true"
              aria-controls="mobile-menu"
              aria-label="Close navigation menu"
              onClick={closeMenu}
            >
              <span />
              <span />
            </button>
          </div>
          <div className="mobile-nav-links">
            {availableNavigationItems.map((item, index) => (
              <a
                key={item.label}
                href={item.href}
                aria-current={activeSection === item.href.slice(1) ? 'location' : undefined}
                style={{ '--nav-index': index } as CSSProperties}
                onClick={(event) => navigate(event, item.href)}
              >
                <span className="mobile-nav-index">0{index + 1}</span>
                {item.label}
              </a>
            ))}
          </div>
          <div className="mobile-menu-theme">
            <ThemeSwitcher theme={theme} onChange={onThemeChange} id="mobile-theme" />
          </div>
          <a className="mobile-menu-email" href={`mailto:${content.profile.email}`}>
            {content.profile.email}
          </a>
          <a className="button button--primary mobile-menu-cta" href={`mailto:${content.profile.email}`}>
            Start a project
          </a>
        </div>
      ) : null}
    </header>
  )
}
