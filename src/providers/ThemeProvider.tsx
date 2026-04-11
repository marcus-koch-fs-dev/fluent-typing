import { createContext, useEffect, type PropsWithChildren } from 'react'
import { useLocalStorageState } from '@hooks/useLocalStorageState'
import { THEMES, THEME_STORAGE_KEY, type ThemeName } from '@lib/themes'

type ThemeContextValue = {
  theme: ThemeName
  themes: readonly ThemeName[]
  setTheme: (theme: ThemeName) => void
}

export const ThemeContext = createContext<ThemeContextValue | null>(null)

export function ThemeProvider({ children }: PropsWithChildren) {
  const [theme, setThemeState] = useLocalStorageState(THEME_STORAGE_KEY, THEMES[0])

  function setTheme(nextTheme: ThemeName) {
    document.documentElement.setAttribute('data-theme', nextTheme)
    document.body.setAttribute('data-theme', nextTheme)
    setThemeState(nextTheme)
  }

  useEffect(() => {
    setTheme(theme as ThemeName)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [theme])

  return (
    <ThemeContext.Provider
      value={{
        theme: theme as ThemeName,
        themes: THEMES,
        setTheme,
      }}
    >
      {children}
    </ThemeContext.Provider>
  )
}
