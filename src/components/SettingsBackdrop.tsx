import {
  FONT_SIZE_MAX,
  FONT_SIZE_MIN,
  FONT_SIZE_STEP,
  PLAYBACK_MODES,
  TEXTAREA_FONT_OPTIONS,
} from '@lib/appSettings'
import { VoiceSettings } from '@components/VoiceSettings'
import { useAppSettings } from '@providers/AppSettingsContext'
import type { SessionResult } from '@lib/sessionResult'
import type { ThemeName } from '@lib/themes'
import type { SpeechVoice } from '@lib/SpeechEngine'

type SettingsBackdropProps = {
  theme: ThemeName
  themes: ThemeName[]
  onThemeChange: (value: ThemeName) => void
  latestResult: SessionResult | null
  historyCount: number
  speech: {
    languages: string[]
    language: string
    onLanguageChange: (value: string) => void
    voiceURI: string
    onVoiceChange: (value: string) => void
    voices: SpeechVoice[]
    voicesForLanguage: SpeechVoice[]
    rate: number
    onRateChange: (value: number) => void
    pitch: number
    onPitchChange: (value: number) => void
  }
}

export function SettingsBackdrop({
  theme,
  themes,
  onThemeChange,
  latestResult,
  historyCount,
  speech,
}: SettingsBackdropProps) {
  const { settings, settingsOpen, updateSettings, closeSettings } = useAppSettings()

  if (!settingsOpen) {
    return null
  }

  return (
    <div
      className="settings-backdrop fixed inset-0 z-40 flex items-center justify-center bg-base-content/55 px-4 py-8"
      role="presentation"
      onClick={closeSettings}
    >
      <section
        className="settings-panel relative z-50 w-full max-w-5xl"
        role="dialog"
        aria-modal="true"
        aria-labelledby="settings-title"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="mb-8 flex items-start justify-between gap-4">
          <div>
            <p className="panel-title">Settings</p>
            <h2 id="settings-title" className="text-3xl font-semibold tracking-tight text-base-content">
              Settings
            </h2>
            <p className="panel-copy mt-2 max-w-2xl">
              Secondary controls and extended session details live here so the training surface can stay quiet.
            </p>
          </div>
          <button type="button" className="utility-button" onClick={closeSettings}>
            Close
          </button>
        </div>

        <div className="settings-grid">
          <section className="settings-section">
            <div>
              <p className="panel-title">Appearance</p>
              <h3 className="panel-heading">Theme and text layout</h3>
            </div>

            <div className="grid gap-4 md:grid-cols-2">
              <label className="form-control gap-2">
                <span className="label-text font-semibold">Theme</span>
                <select
                  className="select select-bordered w-full"
                  value={theme}
                  onChange={(event) => onThemeChange(event.target.value as ThemeName)}
                >
                  {themes.map((entry) => (
                    <option key={entry} value={entry}>
                      {entry}
                    </option>
                  ))}
                </select>
              </label>

              <div className="settings-note">
                <p className="panel-title">Shortcut</p>
                <p className="detail-value">Shift + Backspace</p>
                <p className="metric-copy">Repeat the current chunk during an active dictation run.</p>
              </div>
            </div>

            <div className="grid gap-4 md:grid-cols-2">
              <label className="form-control gap-2">
                <span className="label-text font-semibold">Source font</span>
                <select
                  className="select select-bordered w-full"
                  value={settings.sourceFontFamily}
                  onChange={(event) =>
                    updateSettings({
                      sourceFontFamily: event.target.value as typeof settings.sourceFontFamily,
                    })
                  }
                >
                  {TEXTAREA_FONT_OPTIONS.map((option) => (
                    <option key={option.value} value={option.value}>
                      {option.label}
                    </option>
                  ))}
                </select>
              </label>

              <label className="form-control gap-2">
                <span className="label-text font-semibold">
                  Source size: {settings.sourceFontSize.toFixed(2)}rem
                </span>
                <input
                  className="range range-secondary"
                  type="range"
                  min={FONT_SIZE_MIN}
                  max={FONT_SIZE_MAX}
                  step={FONT_SIZE_STEP}
                  value={settings.sourceFontSize}
                  onChange={(event) =>
                    updateSettings({ sourceFontSize: Number(event.target.value) })
                  }
                />
              </label>

              <label className="form-control gap-2">
                <span className="label-text font-semibold">Typing font</span>
                <select
                  className="select select-bordered w-full"
                  value={settings.typingFontFamily}
                  onChange={(event) =>
                    updateSettings({
                      typingFontFamily: event.target.value as typeof settings.typingFontFamily,
                    })
                  }
                >
                  {TEXTAREA_FONT_OPTIONS.map((option) => (
                    <option key={option.value} value={option.value}>
                      {option.label}
                    </option>
                  ))}
                </select>
              </label>

              <label className="form-control gap-2">
                <span className="label-text font-semibold">
                  Typing size: {settings.typingFontSize.toFixed(2)}rem
                </span>
                <input
                  className="range range-primary"
                  type="range"
                  min={FONT_SIZE_MIN}
                  max={FONT_SIZE_MAX}
                  step={FONT_SIZE_STEP}
                  value={settings.typingFontSize}
                  onChange={(event) =>
                    updateSettings({ typingFontSize: Number(event.target.value) })
                  }
                />
              </label>
            </div>
          </section>

          <section className="settings-section">
            <div>
              <p className="panel-title">Playback</p>
              <h3 className="panel-heading">Dictation flow</h3>
            </div>

            <div className="grid gap-3">
              {PLAYBACK_MODES.map((mode) => (
                <label
                  key={mode}
                  className="settings-choice"
                >
                  <input
                    className="radio radio-primary mt-1"
                    type="radio"
                    name="playback-mode"
                    checked={settings.playbackMode === mode}
                    onChange={() => updateSettings({ playbackMode: mode })}
                  />
                  <span>
                    <span className="block font-semibold">
                      {mode === 'chunk-gated' ? 'Chunk gated' : 'Continuous playback'}
                    </span>
                    <span className="block text-sm text-base-content/70">
                      {mode === 'chunk-gated'
                        ? 'Wait for each chunk to be typed before the next chunk is spoken.'
                        : 'Speak chunks continuously for fast typists and evaluate at the end.'}
                    </span>
                  </span>
                </label>
              ))}
            </div>
          </section>

          <section className="settings-section">
            <div>
              <p className="panel-title">Voice</p>
              <h3 className="panel-heading">Speech setup</h3>
            </div>
            <VoiceSettings
              languages={speech.languages}
              language={speech.language}
              onLanguageChange={speech.onLanguageChange}
              voiceURI={speech.voiceURI}
              onVoiceChange={speech.onVoiceChange}
              voices={speech.voices}
              voicesForLanguage={speech.voicesForLanguage}
              rate={speech.rate}
              onRateChange={speech.onRateChange}
              pitch={speech.pitch}
              onPitchChange={speech.onPitchChange}
            />
          </section>

          <section className="settings-section">
            <div>
              <p className="panel-title">Stats</p>
              <h3 className="panel-heading">Latest run details</h3>
            </div>
            {latestResult ? (
              <div className="detail-grid">
                <div className="detail-card">
                  <p className="panel-title">Accuracy</p>
                  <p className="detail-value">{latestResult.metrics.accuracy}%</p>
                </div>
                <div className="detail-card">
                  <p className="panel-title">Completion</p>
                  <p className="detail-value">{latestResult.metrics.completion}%</p>
                </div>
                <div className="detail-card">
                  <p className="panel-title">Captured events</p>
                  <p className="detail-value">{latestResult.metrics.inputEventCount}</p>
                </div>
                <div className="detail-card">
                  <p className="panel-title">Saved results</p>
                  <p className="detail-value">{historyCount}</p>
                </div>
              </div>
            ) : (
              <div className="settings-note">
                <p className="metric-copy">Complete a session to see extended stats here.</p>
              </div>
            )}
          </section>
        </div>
      </section>
    </div>
  )
}
