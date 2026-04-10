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
      <div className="status-row">
        <strong>Status:</strong> <span>{status}</span>
        <strong>Session:</strong> <span>{sessionActive ? 'active' : 'idle'}</span>
        <strong>Flow:</strong>{' '}
        <span>{awaitingChunkInput ? 'paused until chunk matches' : 'ready'}</span>
        <strong>Input events:</strong> <span>{inputEventCount}</span>
        <strong>Keydowns:</strong> <span>{keydownCount}</span>
      </div>

      {error ? (
        <p className="error" role="alert">
          {error}
        </p>
      ) : null}
    </>
  )
}
