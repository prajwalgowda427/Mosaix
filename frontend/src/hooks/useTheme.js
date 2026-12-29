import { useCallback, useEffect, useState } from 'react'

export const THEME_STORAGE_KEY = 'mosaix-theme'

function readInitialDark() {
  if (typeof document === 'undefined') return false
  return document.documentElement.classList.contains('dark')
}

/**
 * Light/dark theme state, synced with the `.dark` class on <html> and localStorage.
 * The initial class is applied by the inline script in index.html (no flash on load).
 */
export function useTheme() {
  const [isDark, setIsDark] = useState(readInitialDark)

  useEffect(() => {
    document.documentElement.classList.toggle('dark', isDark)
    const meta = document.querySelector('meta[name="theme-color"]')
    if (meta) meta.setAttribute('content', isDark ? '#0a1613' : '#f7f9f4')
  }, [isDark])

  // Follow OS preference changes only while the user has not picked a theme
  useEffect(() => {
    const media = window.matchMedia('(prefers-color-scheme: dark)')
    const onChange = (event) => {
      let stored = null
      try {
        stored = localStorage.getItem(THEME_STORAGE_KEY)
      } catch {
        /* storage blocked — ignore */
      }
      if (!stored) setIsDark(event.matches)
    }
    media.addEventListener('change', onChange)
    return () => media.removeEventListener('change', onChange)
  }, [])

  const toggleTheme = useCallback(() => {
    setIsDark((prev) => {
      const next = !prev
      try {
        localStorage.setItem(THEME_STORAGE_KEY, next ? 'dark' : 'light')
      } catch {
        /* storage blocked — ignore */
      }
      return next
    })
  }, [])

  return { isDark, toggleTheme }
}
