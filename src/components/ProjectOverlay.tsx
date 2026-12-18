import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import type { ProjectData } from '../data/content'

interface ProjectOverlayProps {
  project: ProjectData
  projects: ProjectData[]
  email: string
  onClose: () => void
  onNavigate: (project: ProjectData) => void
}

export function ProjectOverlay({
  project,
  projects,
  email,
  onClose,
  onNavigate,
}: ProjectOverlayProps) {
  const overlayRef = useRef<HTMLDivElement>(null)
  const projectIndex = projects.findIndex((item) => item.slug === project.slug)
  const previousProject = projectIndex > 0 ? projects[projectIndex - 1] : null
  const nextProject = projectIndex >= 0 ? projects[projectIndex + 1] ?? null : null

  useEffect(() => {
    const overlay = overlayRef.current
    if (!overlay) return

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    overlay.querySelector<HTMLButtonElement>('.overlay-close')?.focus()

    if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      gsap.fromTo(
        overlay,
        { opacity: 0 },
        { opacity: 1, duration: 0.35, ease: 'power3.out' },
      )
    }

    return () => {
      document.body.style.overflow = previousOverflow
      gsap.killTweensOf(overlay)
    }
  }, [])

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose()
        return
      }

      const target = event.target
      const isMediaOrInput =
        target instanceof Element &&
        Boolean(target.closest('video, audio, input, textarea, select, [contenteditable="true"]'))

      if (!isMediaOrInput && event.key === 'ArrowLeft' && previousProject) {
        event.preventDefault()
        onNavigate(previousProject)
        return
      }
      if (!isMediaOrInput && event.key === 'ArrowRight' && nextProject) {
        event.preventDefault()
        onNavigate(nextProject)
        return
      }
      if (event.key !== 'Tab' || !overlayRef.current) return

      const focusable = Array.from(
        overlayRef.current.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), video[controls]',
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
    return () => document.removeEventListener('keydown', handleKeyDown)
  }, [nextProject, onClose, onNavigate, previousProject])

  const details = [
    project.client ? { label: 'Client', value: project.client } : null,
    project.year ? { label: 'Year', value: String(project.year) } : null,
    project.role || project.edited
      ? { label: 'Role', value: project.role ?? project.edited ?? '' }
      : null,
    project.objective ? { label: 'Objective', value: project.objective } : null,
    project.result ? { label: 'Result', value: project.result } : null,
    project.software.length > 0
      ? { label: 'Software', value: project.software.join(', ') }
      : null,
    project.techniques.length > 0
      ? { label: 'Techniques', value: project.techniques.join(', ') }
      : null,
    project.sample ? { label: 'Credit', value: 'Stock-footage spec edit' } : null,
    project.source ? { label: 'Source', value: project.source } : null,
    project.creator ? { label: 'Creator', value: project.creator } : null,
    project.license ? { label: 'License', value: project.license } : null,
  ].filter((detail): detail is { label: string; value: string } => detail !== null)

  return (
    <div
      ref={overlayRef}
      className="project-overlay"
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-overlay-title"
    >
      <div className="project-overlay-bar">
        <nav className="project-overlay-navigation" aria-label="Project navigation">
          <button
            type="button"
            className="overlay-step"
            disabled={!previousProject}
            aria-label={
              previousProject
                ? `Previous project: ${previousProject.name}`
                : 'No previous project'
            }
            onClick={() => previousProject && onNavigate(previousProject)}
          >
            Previous
          </button>
          <button
            type="button"
            className="overlay-step"
            disabled={!nextProject}
            aria-label={nextProject ? `Next project: ${nextProject.name}` : 'No next project'}
            onClick={() => nextProject && onNavigate(nextProject)}
          >
            Next
          </button>
        </nav>
        <button type="button" className="overlay-close" onClick={onClose}>
          Close
        </button>
      </div>
      <div className="project-overlay-content">
        <header className="project-overlay-heading">
          <p>{project.format}</p>
          <h2 id="project-overlay-title">{project.name}</h2>
        </header>

        {project.video ? (
          <div className="project-letterbox">
            <video
              src={project.video}
              poster={project.poster ?? undefined}
              controls
              preload="metadata"
              aria-label={`${project.name} edited video`}
            />
          </div>
        ) : project.poster ? (
          <div className="project-letterbox">
            <img src={project.poster} alt={`${project.name} project poster`} />
          </div>
        ) : null}

        {details.length > 0 ? (
          <dl className="project-details">
            {details.map((detail) => (
              <div className="project-detail" key={detail.label}>
                <dt>{detail.label}</dt>
                <dd>{detail.value}</dd>
              </div>
            ))}
          </dl>
        ) : null}

        <a
          className="button button--primary"
          href={`mailto:${email}?subject=${encodeURIComponent(`Project inquiry: ${project.name}`)}`}
        >
          Want a similar edit? Start a project.
        </a>
      </div>
    </div>
  )
}
