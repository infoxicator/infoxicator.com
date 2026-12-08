import * as React from 'react'

export type Theme = 'light' | 'dark-side' | 'terminal-green' | 'vibe-code' | 'torch'

interface ThemeContextType {
  theme: Theme
  setTheme: (theme: Theme) => void
  themes: { id: Theme; name: string }[]
}

const ThemeContext = React.createContext<ThemeContextType | undefined>(undefined)

const themes: { id: Theme; name: string }[] = [
  { id: 'light', name: 'Light' },
  { id: 'dark-side', name: 'Dark Side' },
  { id: 'terminal-green', name: 'Terminal' },
  { id: 'vibe-code', name: 'Vibe Code' },
  { id: 'torch', name: 'Torch Mode' },
]

// Apply the saved palette before paint. React starts from the same state as SSR.
export const themeInitScript = `try {
  const theme = localStorage.getItem('theme')
  if (${JSON.stringify(themes.map(({ id }) => id))}.includes(theme)) {
    document.documentElement.setAttribute('data-theme', theme)
  }
} catch {}`

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [theme, setThemeState] = React.useState<Theme>('light')

  React.useEffect(() => {
    const saved = document.documentElement.getAttribute('data-theme')
    const selected = themes.find(({ id }) => id === saved)
    if (selected) setThemeState(selected.id)
  }, [])

  const setTheme = (newTheme: Theme) => {
    setThemeState(newTheme)
    document.documentElement.setAttribute('data-theme', newTheme)
    try {
      localStorage.setItem('theme', newTheme)
    } catch {
      // Allow the theme to change when browser storage is unavailable.
    }
  }

  return (
    <ThemeContext.Provider value={{ theme, setTheme, themes }}>
      {children}
    </ThemeContext.Provider>
  )
}

export function useTheme() {
  const context = React.useContext(ThemeContext)
  if (context === undefined) {
    throw new Error('useTheme must be used within a ThemeProvider')
  }
  return context
}
