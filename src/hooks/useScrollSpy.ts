import { useEffect, useState } from 'react'

export function useScrollSpy(sectionIds: string[]): string {
  const [activeSection, setActiveSection] = useState('')

  useEffect(() => {
    let frame = 0

    const updateActiveSection = () => {
      window.cancelAnimationFrame(frame)
      frame = window.requestAnimationFrame(() => {
        const sections = sectionIds
          .map((id) => document.getElementById(id))
          .filter((section): section is HTMLElement => section !== null)
        const navHeight = parseFloat(
          getComputedStyle(document.documentElement).getPropertyValue('--nav-height'),
        )
        const threshold = navHeight + Math.max(24, window.innerHeight * 0.2)
        let current = ''

        for (const section of sections) {
          if (section.getBoundingClientRect().top <= threshold) current = section.id
        }

        if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2) {
          current = sections[sections.length - 1]?.id ?? current
        }
        setActiveSection((previous) => previous === current ? previous : current)
      })
    }

    updateActiveSection()
    window.addEventListener('scroll', updateActiveSection, { passive: true })
    window.addEventListener('resize', updateActiveSection, { passive: true })
    window.addEventListener('hashchange', updateActiveSection)
    return () => {
      window.cancelAnimationFrame(frame)
      window.removeEventListener('scroll', updateActiveSection)
      window.removeEventListener('resize', updateActiveSection)
      window.removeEventListener('hashchange', updateActiveSection)
    }
  }, [sectionIds])

  return activeSection
}
