import { createContext } from 'react'

export type ScrollToAnchor = (hash: string) => void

export const LenisScrollContext = createContext<ScrollToAnchor | null>(null)
