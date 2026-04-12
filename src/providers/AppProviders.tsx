import type { PropsWithChildren } from 'react'
import { AppSettingsProvider } from '@providers/AppSettingsProvider'
import { ThemeProvider } from '@providers/ThemeProvider'

export function AppProviders({ children }: PropsWithChildren) {
  return (
    <ThemeProvider>
      <AppSettingsProvider>{children}</AppSettingsProvider>
    </ThemeProvider>
  )
}
