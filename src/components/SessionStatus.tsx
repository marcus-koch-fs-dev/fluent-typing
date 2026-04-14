import type { SpeechStatus } from '@lib/SpeechEngine'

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
    <div className="space-y-3">
      <div className="detail-grid">
        <div className="detail-card">
          <p className="panel-title">Speech</p>
          <p className="detail-value capitalize">{status}</p>
        </div>
        <div className="detail-card">
          <p className="panel-title">Session</p>
          <p className="detail-value">{sessionActive ? 'Active' : 'Idle'}</p>
        </div>
        <div className="detail-card">
          <p className="panel-title">Flow</p>
          <p className="detail-value">{flowLabel}</p>
        </div>
      </div>

      {error ? (
        <p className="detail-error" role="alert">
          {error}
        </p>
      ) : null}
    </div>
  )
}
