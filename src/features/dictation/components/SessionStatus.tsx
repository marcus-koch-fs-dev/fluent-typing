import type { SpeechStatus } from '../speech/SpeechEngine'

type SessionStatusProps = {
  status: SpeechStatus
  sessionActive: boolean
  awaitingChunkInput: boolean
  error: string | null
}

export function SessionStatus({
  status,
  sessionActive,
  awaitingChunkInput,
  error,
}: SessionStatusProps) {
  const flowLabel = awaitingChunkInput ? 'Waiting for match' : sessionActive ? 'In progress' : 'Ready'

  return (
    <>
      <div className="stats stats-vertical border border-base-300 bg-base-200/50 shadow-sm md:stats-horizontal">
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
          <div className="stat-value text-lg">{flowLabel}</div>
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
