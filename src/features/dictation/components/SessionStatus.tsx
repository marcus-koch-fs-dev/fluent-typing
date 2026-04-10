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
  return (
    <>
      <div className="status-row">
        <strong>Status:</strong> <span>{status}</span>
        <strong>Session:</strong> <span>{sessionActive ? 'active' : 'idle'}</span>
        <strong>Flow:</strong>{' '}
        <span>{awaitingChunkInput ? 'paused until chunk matches' : 'ready'}</span>
      </div>

      {error ? (
        <p className="error" role="alert">
          {error}
        </p>
      ) : null}
    </>
  )
}
