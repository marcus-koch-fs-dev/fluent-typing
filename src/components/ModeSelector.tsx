import type { TrainingMode } from '@lib/modes'

type ModeSelectorProps = {
  modes: TrainingMode[]
  activeModeId: TrainingMode['id']
}

export function ModeSelector({ modes, activeModeId }: ModeSelectorProps) {
  return (
    <div className="flex flex-col gap-1 sm:flex-row sm:w-auto">
      {modes.map((mode) => (
        <button
          key={mode.id}
          type="button"
          className={`utility-button ${mode.id !== activeModeId ? 'opacity-30' : ''}`}
          disabled={!mode.available || mode.id !== activeModeId}
        >
          {mode.label}
        </button>
      ))}
    </div>
  )
}
