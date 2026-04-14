type PlaybackControlsProps = {
  onReset: () => void
}

export function PlaybackControls({ onReset }: PlaybackControlsProps) {
  return (
    <button type="button" className="utility-button" onClick={onReset}>
      Reset
    </button>
  )
}
