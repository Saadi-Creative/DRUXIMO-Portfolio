import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const revealEase = 'cubic-bezier(0.16, 1, 0.3, 1)'

export function createReveal(
  elements: Element | Element[],
  options: { start?: string; stagger?: number } = {},
): gsap.core.Tween | null {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return null

  return gsap.from(elements, {
    y: 24,
    opacity: 0,
    duration: 0.7,
    stagger: options.stagger ?? 0,
    ease: revealEase,
    scrollTrigger: {
      trigger: elements,
      start: options.start ?? 'top 85%',
      once: true,
    },
  })
}

export function createMaskReveal(
  elements: Element | Element[],
  options: { start?: string; stagger?: number } = {},
): gsap.core.Tween | null {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return null

  return gsap.from(elements, {
    yPercent: 100,
    opacity: 0,
    duration: 0.8,
    stagger: options.stagger ?? 0.09,
    ease: revealEase,
    scrollTrigger: {
      trigger: elements,
      start: options.start ?? 'top 60%',
      once: true,
    },
  })
}
