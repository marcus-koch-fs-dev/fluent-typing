import { createContext } from 'react'
import type {
  CustomThemeSlotId,
  ThemeOption,
  ThemeScheme,
  ThemeSelectionId,
} from '@lib/themes'

export type ThemeContextValue = {
  theme: ThemeSelectionId
  themes: readonly ThemeOption[]
  activeScheme: ThemeScheme
  setTheme: (theme: ThemeSelectionId) => void
  updateActiveTheme: (nextScheme: Partial<ThemeScheme>) => void
  saveCustomTheme: (slotId: CustomThemeSlotId) => void
}

export const ThemeContext = createContext<ThemeContextValue | null>(null)
