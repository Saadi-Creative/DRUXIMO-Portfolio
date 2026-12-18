import { type ReactNode } from 'react'
import { LenisScrollProvider } from './LenisScrollProvider'

export function SmoothScroll({ children }: { children: ReactNode }) {
  return <LenisScrollProvider>{children}</LenisScrollProvider>
}
