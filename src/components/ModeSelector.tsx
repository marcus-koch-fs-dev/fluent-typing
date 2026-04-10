import type { TrainingMode } from '../lib/modes'

type ModeSelectorProps = {
  modes: TrainingMode[]
  activeModeId: TrainingMode['id']
}

export function ModeSelector({ modes, activeModeId }: ModeSelectorProps) {
  return (
    <div className="join join-vertical w-full sm:join-horizontal sm:w-auto">
      {modes.map((mode) => (
        <button
          key={mode.id}
          type="button"
          className={`btn join-item ${mode.id === activeModeId ? 'btn-primary' : 'btn-ghost'}`}
          disabled={!mode.available || mode.id !== activeModeId}
        >
          {mode.label}
        </button>
      ))}
    </div>
  )
}
