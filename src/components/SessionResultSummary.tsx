import type { SessionResult } from '@lib/sessionResult'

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
      <div className="metric-card">
        <div className="flex items-center justify-between gap-3">
          <div>
            <p className="panel-title">Results</p>
            <p className="text-sm text-base-content/75">No completed session yet</p>
          </div>
          <div className="metric-tag">{historyCount} saved</div>
        </div>
      </div>
    )
  }

  return (
    <div className="compact-metrics">
      <div className="metric-card">
        <div className="mb-2 flex items-center justify-between gap-3">
          <p className="panel-title">Speed</p>
          <div className="metric-tag">{historyCount} saved</div>
        </div>
        <p className="metric-value">{result.metrics.wpm}</p>
        <p className="metric-copy">Words per minute in the latest run</p>
      </div>

      <div className="metric-card">
        <div className="mb-2">
          <p className="panel-title">Errors</p>
        </div>
        <p className="metric-value">{result.metrics.errorCount}</p>
        <p className="metric-copy">Levenshtein distance against the source text</p>
      </div>
    </div>
  )
}
