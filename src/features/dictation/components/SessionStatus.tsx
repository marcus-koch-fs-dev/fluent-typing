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
      <div className="stats stats-vertical border border-base-300 bg-base-200/50 shadow-sm lg:stats-horizontal">
        <div className="stat py-3">
          <div className="stat-title">Speech</div>
          <div className="stat-value text-lg capitalize">{status}</div>
        </div>
        <div className="stat py-3">
          <div className="stat-title">Session</div>
          <div className="stat-value text-lg">{sessionActive ? 'Active' : 'Idle'}</div>
        </div>
        <div className="stat py-3">
          <div className="stat-title">Flow</div>
          <div className="stat-value text-lg">{awaitingChunkInput ? 'Waiting' : 'Ready'}</div>
        </div>
        <div className="stat py-3">
          <div className="stat-title">Events</div>
          <div className="stat-value text-lg">{inputEventCount}</div>
        </div>
        <div className="stat py-3">
          <div className="stat-title">Keydowns</div>
          <div className="stat-value text-lg">{keydownCount}</div>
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
