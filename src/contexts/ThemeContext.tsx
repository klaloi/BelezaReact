import { createContext, useContext, useEffect, ReactNode } from 'react'
import { useUIStore } from "../stores/uiStore"
import type { Theme } from '@/types/index'

interface ThemeContextType {
  theme: Theme
  toggleTheme: () => void
  setTheme: (t: Theme) => void
  isDark: boolean
}

const ThemeContext = createContext<ThemeContextType | null>(null)

export function ThemeProvider({ children }: { children: ReactNode }) {
  const theme      = useUIStore((s) => s.theme)
  const toggleTheme = useUIStore((s) => s.toggleTheme)
  const setTheme   = useUIStore((s) => s.setTheme)

  // Appliquer le thème sur <html> + détecter préférence système
  useEffect(() => {
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)')

    // Premier chargement : si pas de préférence sauvegardée, utiliser le système
    const saved = localStorage.getItem('belezastore-ui')
    if (!saved) {
      setTheme(prefersDark.matches ? 'dark' : 'light')
    }

    // Écouter les changements système
    const handler = (e: MediaQueryListEvent) => {
      const saved = localStorage.getItem('belezastore-ui')
      const parsed = saved ? JSON.parse(saved) : null
      // Ne pas écraser si l'utilisateur a choisi manuellement
      if (!parsed?.state?.theme) {
        setTheme(e.matches ? 'dark' : 'light')
      }
    }

    prefersDark.addEventListener('change', handler)
    return () => prefersDark.removeEventListener('change', handler)
  }, [setTheme])

  // Synchroniser l'attribut data-theme sur <html>
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme)
    // Aussi changer la meta theme-color pour mobile
    const meta = document.querySelector('meta[name="theme-color"]')
    if (meta) {
      meta.setAttribute('content', theme === 'dark' ? '#120D18' : '#FDFAF7')
    }
  }, [theme])

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme, setTheme, isDark: theme === 'dark' }}>
      {children}
    </ThemeContext.Provider>
  )
}

export function useTheme() {
  const ctx = useContext(ThemeContext)
  if (!ctx) throw new Error('useTheme must be used inside ThemeProvider')
  return ctx
}