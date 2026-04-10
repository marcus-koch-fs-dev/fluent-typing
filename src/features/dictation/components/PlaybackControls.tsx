type PlaybackControlsProps = {
  canStart: boolean
  isSpeaking: boolean
  isPaused: boolean
  onStart: () => void
  onPause: () => void
  onResume: () => void
  onReset: () => void
}

export function PlaybackControls({
  canStart,
  isSpeaking,
  isPaused,
  onStart,
  onPause,
  onResume,
  onReset,
}: PlaybackControlsProps) {
  return (
    <div className="controls">
      <button type="button" onClick={onStart} disabled={!canStart}>
        Start
      </button>
      <button type="button" onClick={onPause} disabled={!isSpeaking}>
        Pause
      </button>
      <button type="button" onClick={onResume} disabled={!isPaused}>
        Resume
      </button>
      <button type="button" onClick={onReset}>
        Reset
      </button>
    </div>
  )
}
