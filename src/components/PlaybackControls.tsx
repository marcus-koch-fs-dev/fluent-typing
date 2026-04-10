type PlaybackControlsProps = {
  onReset: () => void
}

export function PlaybackControls({ onReset }: PlaybackControlsProps) {
  return (
    <div>
      <button type="button" className="btn btn-sm btn-outline btn-secondary" onClick={onReset}>
        Reset
      </button>
    </div>
  )
}
