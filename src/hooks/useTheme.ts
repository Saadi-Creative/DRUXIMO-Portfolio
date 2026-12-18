import { useCallback, useEffect, useState } from 'react'

export type ThemeName = 'forest' | 'navy-amber'

const STORAGE_KEY = 'druximo-theme'

function isThemeName(value: string | null): value is ThemeName {
  return value === 'forest' || value === 'navy-amber'
}

export function useTheme() {
  const [theme, setTheme] = useState<ThemeName>(() => {
    try {
      const stored = window.localStorage.getItem(STORAGE_KEY)
      if (stored === 'amber' || stored === 'coral') {
        window.localStorage.setItem(STORAGE_KEY, 'navy-amber')
        return 'navy-amber'
      }
      return isThemeName(stored) ? stored : 'forest'
    } catch {
      return 'forest'
    }
  })

  useEffect(() => {
    document.documentElement.dataset.theme = theme
    document.body.classList.add('theme-ready')
  }, [theme])

  const changeTheme = useCallback((nextTheme: ThemeName) => {
    setTheme(nextTheme)
    document.documentElement.dataset.theme = nextTheme

    try {
      window.localStorage.setItem(STORAGE_KEY, nextTheme)
    } catch {
      // Storage failure falls back to the in-memory Forest theme.
    }
  }, [])

  return { theme, changeTheme }
}
