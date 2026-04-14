import { createContext, useContext } from 'react'
import type { AppSettings } from '@lib/appSettings'

export type AppSettingsContextValue = {
  settings: AppSettings
  updateSettings: (nextSettings: Partial<AppSettings>) => void
  settingsOpen: boolean
  openSettings: () => void
  closeSettings: () => void
}

export const AppSettingsContext = createContext<AppSettingsContextValue | null>(null)

export function useAppSettings() {
  const context = useContext(AppSettingsContext)

  if (!context) {
    throw new Error('useAppSettings must be used within AppSettingsProvider')
  }

  return context
}
