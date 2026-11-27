import { useEffect, useState } from 'react'

/** ThemeSwitch – the round light/dark switch fixed at the bottom-right. Logic: engine → "THEME SWITCH". */
export default function ThemeSwitch() {
  const [theme, setTheme] = useState(() => {
    if (typeof window === 'undefined') return 'light'
    const saved = window.localStorage.getItem('theme')
    if (saved === 'dark' || saved === 'light') return saved
    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
  })

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme)
    try {
      window.localStorage.setItem('theme', theme)
    } catch {
      // تجاهل خطأ التخزين لو متاح
    }
  }, [theme])

  function handleToggle() {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'))
  }

  return (
    <button
      type="button"
      className="sw"
      id="theme"
      aria-label="Toggle light and dark theme"
      aria-pressed={theme === 'dark'}
      onClick={handleToggle}
    >
      <i className="sw-icon"></i>
    </button>
  )
}