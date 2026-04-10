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
      <div className="rounded-box border border-dashed border-base-300 bg-base-200/40 p-4">
        <div className="flex items-center justify-between gap-3">
          <div>
            <p className="panel-title">Results</p>
            <p className="text-sm text-base-content/75">No completed session yet</p>
          </div>
          <div className="badge badge-outline">{historyCount} saved</div>
        </div>
      </div>
    )
  }

  return (
    <div className="rounded-box border border-base-300 bg-base-200/60 p-4">
      <div className="mb-4 flex items-center justify-between gap-3">
        <div>
          <p className="panel-title">Results</p>
          <h3 className="text-base font-semibold">Latest completed run</h3>
        </div>
        <div className="badge badge-outline">{historyCount} saved</div>
      </div>

      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
        <div className="metric-tile rounded-box p-3">
          <p className="text-xs uppercase tracking-[0.22em] text-base-content/55">Accuracy</p>
          <p className="mt-2 text-2xl font-semibold">{result.metrics.accuracy}%</p>
        </div>
        <div className="metric-tile rounded-box p-3">
          <p className="text-xs uppercase tracking-[0.22em] text-base-content/55">Completion</p>
          <p className="mt-2 text-2xl font-semibold">{result.metrics.completion}%</p>
        </div>
        <div className="metric-tile rounded-box p-3">
          <p className="text-xs uppercase tracking-[0.22em] text-base-content/55">WPM</p>
          <p className="mt-2 text-2xl font-semibold">{result.metrics.wpm}</p>
        </div>
        <div className="metric-tile rounded-box p-3">
          <p className="text-xs uppercase tracking-[0.22em] text-base-content/55">Errors</p>
          <p className="mt-2 text-2xl font-semibold">{result.metrics.errorCount}</p>
        </div>
      </div>
    </div>
  )
}
