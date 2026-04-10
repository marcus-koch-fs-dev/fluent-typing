type PlaybackControlsProps = {
  onReset: () => void
}

export function PlaybackControls({ onReset }: PlaybackControlsProps) {
  return (
    <div className="controls">
      <button type="button" onClick={onReset}>
        Reset
      </button>
    </div>
  )
}
