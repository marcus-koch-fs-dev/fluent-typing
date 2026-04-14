import { useMemo, useState, type PropsWithChildren } from 'react'
import { useLocalStorageJsonState } from '@hooks/useLocalStorageJsonState'
import {
  APP_SETTINGS_STORAGE_KEY,
  DEFAULT_APP_SETTINGS,
  type AppSettings,
} from '@lib/appSettings'
import { AppSettingsContext, type AppSettingsContextValue } from '@providers/AppSettingsContext'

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
