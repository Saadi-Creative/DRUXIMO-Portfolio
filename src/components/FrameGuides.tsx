import { useLayoutEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { useReducedMotion } from '../hooks/useReducedMotion'

interface FrameGuidesProps {
  active: boolean
}

export function FrameGuides({ active }: FrameGuidesProps) {
  const guidesRef = useRef<SVGSVGElement>(null)
  const reducedMotion = useReducedMotion()

  useLayoutEffect(() => {
    if (!active || !guidesRef.current) return

    const paths = guidesRef.current.querySelectorAll('path')
    if (reducedMotion) {
      gsap.set(paths, { strokeDashoffset: 0 })
      return
    }

    const animation = gsap.fromTo(
      paths,
      { strokeDashoffset: 100 },
      {
        strokeDashoffset: 0,
        duration: 0.8,
        stagger: 0.04,
        ease: 'cubic-bezier(0.16, 1, 0.3, 1)',
      },
    )
    return () => {
      animation.kill()
    }
  }, [active, reducedMotion])

  return (
    <svg
      ref={guidesRef}
      className="frame-guides"
      viewBox="0 0 100 100"
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      <path d="M 28 3 H 3 V 28" pathLength="100" />
      <path d="M 72 3 H 97 V 28" pathLength="100" />
      <path d="M 3 72 V 97 H 28" pathLength="100" />
      <path d="M 97 72 V 97 H 72" pathLength="100" />
    </svg>
  )
}
