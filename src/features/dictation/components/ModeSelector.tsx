import type { TrainingMode } from '../modes'

type ModeSelectorProps = {
  modes: TrainingMode[]
  activeModeId: TrainingMode['id']
}

export function ModeSelector({ modes, activeModeId }: ModeSelectorProps) {
  return (
    <div className="mode-row">
      {modes.map((mode) => (
        <button key={mode.id} type="button" disabled={!mode.available || mode.id !== activeModeId}>
          {mode.label}
        </button>
      ))}
    </div>
  )
}
