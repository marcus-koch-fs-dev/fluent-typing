import { createContext, useContext, useMemo, useState, type PropsWithChildren } from 'react'
import { useLocalStorageJsonState } from '@hooks/useLocalStorageJsonState'
import {
  APP_SETTINGS_STORAGE_KEY,
  DEFAULT_APP_SETTINGS,
  type AppSettings,
} from '@lib/appSettings'

type AppSettingsContextValue = {
  settings: AppSettings
  updateSettings: (nextSettings: Partial<AppSettings>) => void
  settingsOpen: boolean
  openSettings: () => void
  closeSettings: () => void
}

const AppSettingsContext = createContext<AppSettingsContextValue | null>(null)

export function AppSettingsProvider({ children }: PropsWithChildren) {
  const [settings, setSettings] = useLocalStorageJsonState<AppSettings>(
    APP_SETTINGS_STORAGE_KEY,
    DEFAULT_APP_SETTINGS,
  )
  const [settingsOpen, setSettingsOpen] = useState(false)

  const value = useMemo<AppSettingsContextValue>(
    () => ({
      settings,
      updateSettings(nextSettings) {
        setSettings((currentSettings) => ({
          ...currentSettings,
          ...nextSettings,
        }))
      },
      settingsOpen,
      openSettings() {
        setSettingsOpen(true)
      },
      closeSettings() {
        setSettingsOpen(false)
      },
    }),
    [settings, setSettings, settingsOpen],
  )

  return <AppSettingsContext.Provider value={value}>{children}</AppSettingsContext.Provider>
}

export function useAppSettings() {
  const context = useContext(AppSettingsContext)

  if (!context) {
    throw new Error('useAppSettings must be used within AppSettingsProvider')
  }

  return context
}
