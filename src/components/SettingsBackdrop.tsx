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
import type { SpeechVoice } from '@lib/SpeechEngine'
import type {
  CustomThemeSlotId,
  ThemeOption,
  ThemeScheme,
  ThemeSelectionId,
} from '@lib/themes'

type SettingsBackdropProps = {
  theme: ThemeSelectionId
  themes: readonly ThemeOption[]
  activeScheme: ThemeScheme
  onThemeChange: (value: ThemeSelectionId) => void
  onThemeColorChange: (value: Partial<ThemeScheme>) => void
  onSaveCustomTheme: (slotId: CustomThemeSlotId) => void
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
  activeScheme,
  onThemeChange,
  onThemeColorChange,
  onSaveCustomTheme,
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
                <span className="label-text font-semibold">Preset</span>
                <select
                  className="select select-bordered w-full"
                  value={theme}
                  onChange={(event) => onThemeChange(event.target.value as ThemeSelectionId)}
                >
                  {themes.map((entry) => (
                    <option key={entry.id} value={entry.id} disabled={entry.disabled}>
                      {entry.label}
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
              <label className="color-field">
                <span className="label-text font-semibold">Background</span>
                <div className="color-input-row">
                  <input
                    className="color-swatch"
                    type="color"
                    value={activeScheme.background}
                    onChange={(event) => onThemeColorChange({ background: event.target.value })}
                  />
                  <span className="color-value">{activeScheme.background}</span>
                </div>
              </label>

              <label className="color-field">
                <span className="label-text font-semibold">Text surfaces</span>
                <div className="color-input-row">
                  <input
                    className="color-swatch"
                    type="color"
                    value={activeScheme.surface}
                    onChange={(event) => onThemeColorChange({ surface: event.target.value })}
                  />
                  <span className="color-value">{activeScheme.surface}</span>
                </div>
              </label>

              <label className="color-field">
                <span className="label-text font-semibold">Input text</span>
                <div className="color-input-row">
                  <input
                    className="color-swatch"
                    type="color"
                    value={activeScheme.inputText}
                    onChange={(event) => onThemeColorChange({ inputText: event.target.value })}
                  />
                  <span className="color-value">{activeScheme.inputText}</span>
                </div>
              </label>

              <label className="color-field">
                <span className="label-text font-semibold">UI text</span>
                <div className="color-input-row">
                  <input
                    className="color-swatch"
                    type="color"
                    value={activeScheme.uiText}
                    onChange={(event) => onThemeColorChange({ uiText: event.target.value })}
                  />
                  <span className="color-value">{activeScheme.uiText}</span>
                </div>
              </label>

              <label className="color-field md:col-span-2">
                <span className="label-text font-semibold">Accent</span>
                <div className="color-input-row">
                  <input
                    className="color-swatch"
                    type="color"
                    value={activeScheme.accent}
                    onChange={(event) => onThemeColorChange({ accent: event.target.value })}
                  />
                  <span className="color-value">{activeScheme.accent}</span>
                </div>
              </label>
            </div>

            <div className="save-slots">
              <button
                type="button"
                className="utility-button"
                onClick={() => onSaveCustomTheme('custom-1')}
              >
                Save to Custom 1
              </button>
              <button
                type="button"
                className="utility-button"
                onClick={() => onSaveCustomTheme('custom-2')}
              >
                Save to Custom 2
              </button>
              <button
                type="button"
                className="utility-button"
                onClick={() => onSaveCustomTheme('custom-3')}
              >
                Save to Custom 3
              </button>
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
                    <span className="block text-sm panel-copy">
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
