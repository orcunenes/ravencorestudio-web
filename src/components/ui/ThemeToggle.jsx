import { useTheme } from '../../theme/ThemeContext'
import { SunIcon, MoonIcon } from './icons'
import './ThemeToggle.css'

function ThemeToggle({ className = '' }) {
  const { theme, toggleTheme } = useTheme()
  const isDark = theme === 'dark'

  return (
    <button
      type="button"
      className={`theme-toggle ${className}`.trim()}
      onClick={toggleTheme}
      aria-label={isDark ? 'Switch to light theme' : 'Switch to dark theme'}
      aria-pressed={isDark}
    >
      <span className="theme-toggle__track">
        <span className="theme-toggle__thumb">
          <SunIcon className="theme-toggle__icon theme-toggle__icon--sun" />
          <MoonIcon className="theme-toggle__icon theme-toggle__icon--moon" />
        </span>
      </span>
    </button>
  )
}

export default ThemeToggle
