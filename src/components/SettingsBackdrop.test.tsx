import { fireEvent, render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it } from 'vitest'
import { APP_SETTINGS_STORAGE_KEY, DEFAULT_APP_SETTINGS } from '@lib/appSettings'
import { useAppSettings } from '@providers/AppSettingsProvider'
import { AppProviders } from '@providers/AppProviders'
import { SettingsBackdrop } from './SettingsBackdrop'

function SettingsHarness() {
  const { openSettings } = useAppSettings()

  return (
    <>
      <button type="button" onClick={openSettings}>
        Open settings
      </button>
      <SettingsBackdrop />
    </>
  )
}

describe('SettingsBackdrop', () => {
  it('opens and persists playback and text appearance settings', async () => {
    const user = userEvent.setup()

    render(
      <AppProviders>
        <SettingsHarness />
      </AppProviders>,
    )

    await user.click(screen.getByRole('button', { name: /open settings/i }))

    await user.click(screen.getByRole('radio', { name: /continuous playback/i }))
    await user.selectOptions(screen.getByLabelText(/source font/i), 'georgia')
    await user.selectOptions(screen.getByLabelText(/typing font/i), 'jetbrains-mono')

    fireEvent.change(screen.getByRole('slider', { name: /source size/i }), {
      target: { value: '1.25' },
    })
    fireEvent.change(screen.getByRole('slider', { name: /typing size/i }), {
      target: { value: '1.4' },
    })

    expect(JSON.parse(localStorage.getItem(APP_SETTINGS_STORAGE_KEY) ?? '{}')).toEqual({
      ...DEFAULT_APP_SETTINGS,
      playbackMode: 'continuous',
      sourceFontFamily: 'georgia',
      sourceFontSize: 1.25,
      typingFontFamily: 'jetbrains-mono',
      typingFontSize: 1.4,
    })
  })
})
