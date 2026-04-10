import type { SpeechStatus } from '../speech/SpeechEngine'

type SessionStatusProps = {
  status: SpeechStatus
  sessionActive: boolean
  awaitingChunkInput: boolean
  inputEventCount: number
  keydownCount: number
  error: string | null
}

export function SessionStatus({
  status,
  sessionActive,
  awaitingChunkInput,
  inputEventCount,
  keydownCount,
  error,
}: SessionStatusProps) {
  return (
    <>
      <div className="status-grid">
        <div className="metric-tile rounded-box p-3">
          <p className="text-xs uppercase tracking-[0.22em] text-base-content/55">Speech</p>
          <p className="mt-2 text-lg font-semibold capitalize">{status}</p>
        </div>
        <div className="metric-tile rounded-box p-3">
          <p className="text-xs uppercase tracking-[0.22em] text-base-content/55">Session</p>
          <p className="mt-2 text-lg font-semibold">{sessionActive ? 'Active' : 'Idle'}</p>
        </div>
        <div className="metric-tile rounded-box p-3">
          <p className="text-xs uppercase tracking-[0.22em] text-base-content/55">Flow</p>
          <p className="mt-2 text-lg font-semibold">
            {awaitingChunkInput ? 'Waiting' : 'Ready'}
          </p>
        </div>
        <div className="metric-tile rounded-box p-3">
          <p className="text-xs uppercase tracking-[0.22em] text-base-content/55">Events</p>
          <p className="mt-2 text-lg font-semibold">{inputEventCount}</p>
        </div>
        <div className="metric-tile rounded-box p-3">
          <p className="text-xs uppercase tracking-[0.22em] text-base-content/55">Keydowns</p>
          <p className="mt-2 text-lg font-semibold">{keydownCount}</p>
        </div>
      </div>

      {error ? (
        <p className="alert alert-error mt-4" role="alert">
          {error}
        </p>
      ) : null}
    </>
  )
}
