import type { SessionResult } from '../evaluation/sessionResult'

type SessionResultSummaryProps = {
  result: SessionResult | null
  historyCount: number
}

export function SessionResultSummary({
  result,
  historyCount,
}: SessionResultSummaryProps) {
  if (!result) {
    return (
      <div className="chunk-summary">
        <strong>Results:</strong> <span>No completed session yet</span>
        <strong>History:</strong> <span>{historyCount}</span>
      </div>
    )
  }

  return (
    <div className="chunk-summary">
      <strong>Accuracy:</strong> <span>{result.metrics.accuracy}%</span>
      <strong>Completion:</strong> <span>{result.metrics.completion}%</span>
      <strong>WPM:</strong> <span>{result.metrics.wpm}</span>
      <strong>Errors:</strong> <span>{result.metrics.errorCount}</span>
      <strong>History:</strong> <span>{historyCount}</span>
    </div>
  )
}
