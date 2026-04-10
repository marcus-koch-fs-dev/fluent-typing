type PlaybackControlsProps = {
  onReset: () => void
}

export function PlaybackControls({ onReset }: PlaybackControlsProps) {
  return (
    <div className="control-stack">
      <button type="button" className="btn btn-outline btn-secondary" onClick={onReset}>
        Reset
      </button>
    </div>
  )
}
