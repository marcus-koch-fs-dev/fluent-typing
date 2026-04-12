import { useAppSettings } from '@providers/AppSettingsProvider'

export function SettingsBackdrop() {
  const { settingsOpen, closeSettings } = useAppSettings()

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

        <p className="text-sm text-base-content/70">
          Training and text appearance settings will be available here.
        </p>
      </section>
    </div>
  )
}
