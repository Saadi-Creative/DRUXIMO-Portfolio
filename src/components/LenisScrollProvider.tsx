import type { ReactNode } from 'react'
import { LenisScrollContext } from '../lib/lenis-scroll-context'
import { useLenis } from '../hooks/useLenis'

export function LenisScrollProvider({ children }: { children: ReactNode }) {
  const scrollTo = useLenis()
  return (
    <LenisScrollContext.Provider value={scrollTo}>
      {children}
    </LenisScrollContext.Provider>
  )
}
