import { useCallback, useContext, useEffect, useRef } from 'react'
import Lenis from 'lenis'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useReducedMotion } from './useReducedMotion'
import { LenisScrollContext } from '../lib/lenis-scroll-context'

gsap.registerPlugin(ScrollTrigger)

type ScrollToAnchor = (hash: string) => void

export function useLenis(): ScrollToAnchor {
  const reducedMotion = useReducedMotion()
  const lenisRef = useRef<Lenis | null>(null)

  useEffect(() => {
    const isDesktop = window.matchMedia('(min-width: 769px)').matches
    if (!isDesktop || reducedMotion) return

    const lenis = new Lenis({
      duration: 1.1,
      easing: (value) => Math.min(1, 1.001 - Math.pow(2, -10 * value)),
      smoothWheel: true,
    })
    lenisRef.current = lenis

    const update = (time: number) => lenis.raf(time * 1000)
    const refresh = () => ScrollTrigger.refresh()
    let resizeTimer: number | undefined

    gsap.ticker.add(update)
    gsap.ticker.lagSmoothing(0)
    document.fonts.ready.then(refresh)

    const handleResize = () => {
      window.clearTimeout(resizeTimer)
      resizeTimer = window.setTimeout(refresh, 200)
    }

    window.addEventListener('resize', handleResize, { passive: true })

    return () => {
      window.clearTimeout(resizeTimer)
      window.removeEventListener('resize', handleResize)
      gsap.ticker.remove(update)
      lenisRef.current = null
      lenis.destroy()
      ScrollTrigger.getAll().forEach((trigger) => trigger.kill())
    }
  }, [reducedMotion])

  return useCallback((hash: string) => {
    const target = document.querySelector<HTMLElement>(hash)
    if (!target) return

    const offset = -Number.parseFloat(
      getComputedStyle(document.documentElement).getPropertyValue('--nav-height'),
    )
    if (lenisRef.current) {
      lenisRef.current.scrollTo(target, { offset })
    } else {
      const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
      window.scrollTo({
        top: target.getBoundingClientRect().top + window.scrollY + offset,
        behavior: reduceMotion ? 'instant' : 'smooth',
      })
    }

    if (window.location.hash !== hash) {
      window.history.pushState(null, '', hash)
    }
  }, [])
}

export function useLenisScrollTo(): ScrollToAnchor {
  const scrollTo = useContext(LenisScrollContext)
  return scrollTo ?? ((hash) => {
    const target = document.querySelector<HTMLElement>(hash)
    if (!target) return
    const offset = -Number.parseFloat(
      getComputedStyle(document.documentElement).getPropertyValue('--nav-height'),
    )
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    window.scrollTo({
      top: target.getBoundingClientRect().top + window.scrollY + offset,
      behavior: reduceMotion ? 'instant' : 'smooth',
    })
    if (window.location.hash !== hash) window.history.pushState(null, '', hash)
  })
}

