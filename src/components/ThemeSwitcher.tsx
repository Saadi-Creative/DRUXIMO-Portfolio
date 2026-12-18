import type { KeyboardEvent } from 'react'
import type { ThemeName } from '../hooks/useTheme'

interface ThemeSwitcherProps {
  theme: ThemeName
  onChange: (theme: ThemeName) => void
  id: string
}

export function ThemeSwitcher({ theme, onChange, id }: ThemeSwitcherProps) {
  const handleKeyDown = (event: KeyboardEvent<HTMLButtonElement>) => {
    if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return

    event.preventDefault()
    const nextId = event.currentTarget.id.endsWith('forest')
      ? `${id}-navy-amber`
      : `${id}-forest`
    document.getElementById(nextId)?.focus()
  }

  return (
    <div className="theme-switcher" role="group" aria-label="Choose visual theme">
      <button
        id={`${id}-forest`}
        type="button"
        className="theme-option"
        aria-pressed={theme === 'forest'}
        onClick={() => onChange('forest')}
        onKeyDown={handleKeyDown}
      >
        <span className="theme-dot theme-dot--forest" aria-hidden="true" />
        <span>Forest</span>
      </button>
      <button
        id={`${id}-navy-amber`}
        type="button"
        className="theme-option"
        aria-pressed={theme === 'navy-amber'}
        onClick={() => onChange('navy-amber')}
        onKeyDown={handleKeyDown}
      >
        <span className="theme-dot theme-dot--amber" aria-hidden="true" />
        <span>Navy &amp; Amber</span>
      </button>
    </div>
  )
}
