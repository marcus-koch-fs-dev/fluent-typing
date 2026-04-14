import { createContext } from 'react'
import type { ThemeName } from '@lib/themes'

export type ThemeContextValue = {
  theme: ThemeName
  themes: readonly ThemeName[]
  setTheme: (theme: ThemeName) => void
}

export const ThemeContext = createContext<ThemeContextValue | null>(null)
