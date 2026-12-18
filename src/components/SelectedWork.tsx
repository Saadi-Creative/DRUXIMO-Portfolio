import {
  lazy,
  Suspense,
  useCallback,
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
} from 'react'
import type { KeyboardEvent as ReactKeyboardEvent, PointerEvent } from 'react'
import { gsap } from 'gsap'
import { Flip } from 'gsap/Flip'
import contentJson from '../data/content.json'
import type { ContentData, ProjectData } from '../data/content'

const ProjectOverlay = lazy(() =>
  import('./ProjectOverlay').then((module) => ({ default: module.ProjectOverlay })),
)

type Filter = 'All' | 'Long-form' | 'Short-form'
const filterOptions: Filter[] = ['All', 'Long-form', 'Short-form']

gsap.registerPlugin(Flip)

export function SelectedWork() {
  const content = contentJson as ContentData
  const [filter, setFilter] = useState<Filter>('All')
  const [activeProject, setActiveProject] = useState<ProjectData | null>(null)
  const [cursorVisible, setCursorVisible] = useState(false)
  const openerRef = useRef<HTMLElement | null>(null)
  const gridRef = useRef<HTMLDivElement>(null)
  const cursorRef = useRef<HTMLDivElement>(null)
  const filterButtonRefs = useRef<Array<HTMLButtonElement | null>>([])
  const flipStateRef = useRef<ReturnType<typeof Flip.getState> | null>(null)

  const projects = useMemo(
    () => content.projects.filter((project) => Boolean(project.poster)),
    [content.projects],
  )
  const visibleProjects = filter === 'All'
    ? projects
    : projects.filter((project) => project.format === filter)

  const closeOverlay = useCallback(() => {
    const state = window.history.state
    if (state && typeof state === 'object' && state.projectOverlay === true) {
      window.history.back()
      return
    }

    const url = new URL(window.location.href)
    url.hash = ''
    window.history.replaceState(state, '', url)
    setActiveProject(null)
  }, [])

  useEffect(() => {
    const syncHash = () => {
      const slug = window.location.hash.startsWith('#project-')
        ? window.location.hash.slice('#project-'.length)
        : null
      setActiveProject(
        slug ? projects.find((project) => encodeURIComponent(project.slug) === slug) ?? null : null,
      )
    }
    syncHash()
    window.addEventListener('hashchange', syncHash)
    window.addEventListener('popstate', syncHash)
    return () => {
      window.removeEventListener('hashchange', syncHash)
      window.removeEventListener('popstate', syncHash)
    }
  }, [projects])

  useEffect(() => {
    if (activeProject) return
    const frame = window.requestAnimationFrame(() => openerRef.current?.focus())
    return () => window.cancelAnimationFrame(frame)
  }, [activeProject])

  const openProject = (project: ProjectData, trigger: HTMLElement) => {
    openerRef.current = trigger
    const state = window.history.state
    window.history.pushState(
      { ...(state && typeof state === 'object' ? state : {}), projectOverlay: true },
      '',
      `#project-${encodeURIComponent(project.slug)}`,
    )
    setActiveProject(project)
  }

  const changeFilter = (nextFilter: Filter) => {
    if (nextFilter === filter) return
    if (
      !window.matchMedia('(prefers-reduced-motion: reduce)').matches &&
      gridRef.current
    ) {
      flipStateRef.current = Flip.getState(
        gridRef.current.querySelectorAll<HTMLElement>('.project-card:not([hidden])'),
      )
    }
    setFilter(nextFilter)
  }

  const handleFilterKeyDown = (
    event: ReactKeyboardEvent<HTMLButtonElement>,
    index: number,
  ) => {
    const direction = event.key === 'ArrowRight' || event.key === 'ArrowDown'
      ? 1
      : event.key === 'ArrowLeft' || event.key === 'ArrowUp'
        ? -1
        : 0
    if (!direction) return

    event.preventDefault()
    const nextIndex = (index + direction + filterOptions.length) % filterOptions.length
    changeFilter(filterOptions[nextIndex])
    filterButtonRefs.current[nextIndex]?.focus()
  }

  useLayoutEffect(() => {
    const state = flipStateRef.current
    flipStateRef.current = null
    if (!state || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    Flip.from(state, {
      absolute: true,
      duration: 0.55,
      ease: 'power3.out',
      stagger: 0.035,
      scale: true,
      fade: true,
    })
  }, [filter])

  const navigateProject = useCallback((project: ProjectData) => {
    window.history.replaceState(
      window.history.state,
      '',
      `#project-${encodeURIComponent(project.slug)}`,
    )
    setActiveProject(project)
  }, [])

  if (projects.length === 0) return null

  const moveCursor = (event: PointerEvent<HTMLButtonElement>) => {
    if (event.pointerType !== 'mouse') return
    cursorRef.current?.style.setProperty('--cursor-x', `${event.clientX}px`)
    cursorRef.current?.style.setProperty('--cursor-y', `${event.clientY}px`)
  }

  const showCursorAndPreview = (event: PointerEvent<HTMLButtonElement>) => {
    if (event.pointerType !== 'mouse') return
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    setCursorVisible(!reduceMotion)
    cursorRef.current?.style.setProperty('--cursor-x', `${event.clientX}px`)
    cursorRef.current?.style.setProperty('--cursor-y', `${event.clientY}px`)
    if (reduceMotion) return

    const preview = event.currentTarget.querySelector('video')
    if (!preview) return
    void preview.play().then(
      () => {
        preview.dataset.playing = 'true'
      },
      () => {
        preview.dataset.playing = 'false'
      },
    )
  }

  const stopPreview = (event: PointerEvent<HTMLButtonElement>) => {
    setCursorVisible(false)
    const preview = event.currentTarget.querySelector('video')
    if (!preview) return
    preview.pause()
    preview.currentTime = 0
    preview.dataset.playing = 'false'
  }

  return (
    <section id="work" className="selected-work" aria-labelledby="work-title">
      <div className="section-shell">
        <header className="section-heading">
          <p className="section-kicker">Selected work</p>
          <h2 id="work-title">Editing built around attention.</h2>
        </header>

        <div className="project-filters" role="radiogroup" aria-label="Filter projects">
          {filterOptions.map((option, index) => (
            <button
              key={option}
              ref={(element) => {
                filterButtonRefs.current[index] = element
              }}
              type="button"
              role="radio"
              aria-checked={filter === option}
              tabIndex={filter === option ? 0 : -1}
              onClick={() => changeFilter(option)}
              onKeyDown={(event) => handleFilterKeyDown(event, index)}
            >
              {option}
            </button>
          ))}
        </div>

        <div ref={gridRef} className="project-grid">
          {projects.map((project) => {
            const isVisible = visibleProjects.includes(project)
            const visibleIndex = visibleProjects.indexOf(project)
            const layoutClass = visibleIndex < 0
              ? ''
              : visibleIndex % 3 === 0
                ? ' project-card--wide'
                : visibleIndex % 3 === 1
                  ? ' project-card--offset'
                  : ' project-card--full'
            return (
              <article
                className={`project-card${layoutClass}`}
                key={project.slug}
                hidden={!isVisible}
              >
                <button
                  type="button"
                  className="project-trigger"
                  aria-label={`Open ${project.name}`}
                  onClick={(event) => openProject(project, event.currentTarget)}
                  onPointerEnter={showCursorAndPreview}
                  onPointerMove={moveCursor}
                  onPointerLeave={stopPreview}
                >
                  <span className="project-media">
                    {project.poster ? (
                      <img
                        src={project.poster}
                        alt=""
                        width="1280"
                        height="720"
                        loading="lazy"
                      />
                    ) : null}
                    {project.previewVideo ? (
                      <video
                        className="project-preview"
                        src={project.previewVideo}
                        muted
                        loop
                        playsInline
                        preload="none"
                        data-playing="false"
                        aria-hidden="true"
                      />
                    ) : null}
                  </span>
                  <span className="project-meta">
                    <span>
                      <strong>{project.name}</strong>
                      {project.sample ? (
                        <small className="project-sample-badge">Spec edit · stock footage</small>
                      ) : project.client ? (
                        <small>{project.client}</small>
                      ) : null}
                    </span>
                    <span className="project-format">
                      {project.format}
                      {project.year ? ` · ${project.year}` : null}
                    </span>
                  </span>
                </button>
              </article>
            )
          })}
        </div>
      </div>

      <div
        ref={cursorRef}
        className="project-cursor"
        data-visible={cursorVisible}
        aria-hidden="true"
      >
        View
      </div>

      {activeProject ? (
        <Suspense
          fallback={
            <div className="project-overlay-loading" role="status">
              Loading project…
            </div>
          }
        >
          <ProjectOverlay
            project={activeProject}
            projects={visibleProjects}
            email={content.profile.email}
            onClose={closeOverlay}
            onNavigate={navigateProject}
          />
        </Suspense>
      ) : null}
    </section>
  )
}
