import {
  FONT_SIZE_MAX,
  FONT_SIZE_MIN,
  FONT_SIZE_STEP,
  PLAYBACK_MODES,
  TEXTAREA_FONT_OPTIONS,
} from '@lib/appSettings'
import { useAppSettings } from '@providers/AppSettingsProvider'

export function SettingsBackdrop() {
  const { settings, settingsOpen, updateSettings, closeSettings } = useAppSettings()

  if (!settingsOpen) {
    return null
  }

  return (
    <div
      className="settings-backdrop fixed inset-0 z-40 flex items-center justify-center bg-base-content/40 px-4 py-8"
      role="presentation"
      onClick={closeSettings}
    >
      <section
        className="glass-panel relative z-50 w-full max-w-lg rounded-[1.75rem] border border-base-300 p-6 shadow-2xl"
        role="dialog"
        aria-modal="true"
        aria-labelledby="settings-title"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="mb-4 flex items-start justify-between gap-4">
          <div>
            <p className="panel-title">Preferences</p>
            <h2 id="settings-title" className="text-2xl font-black tracking-tight">
              Settings
            </h2>
          </div>
          <button type="button" className="btn btn-ghost btn-sm" onClick={closeSettings}>
            Close
          </button>
        </div>

        <div className="grid gap-6">
          <section className="space-y-3">
            <div>
              <p className="panel-title">Playback</p>
              <h3 className="text-lg font-semibold">Dictation flow</h3>
            </div>

            <div className="grid gap-3">
              {PLAYBACK_MODES.map((mode) => (
                <label
                  key={mode}
                  className="flex cursor-pointer items-start gap-3 rounded-2xl border border-base-300 bg-base-100/70 p-4"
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

          <section className="space-y-4">
            <div>
              <p className="panel-title">Text Appearance</p>
              <h3 className="text-lg font-semibold">Textarea styling</h3>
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
        </div>
      </section>
    </div>
  )
}
