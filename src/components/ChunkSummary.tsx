type ChunkSummaryProps = {
  chunkCount: number
  currentChunk: string | null
  awaitingChunkInput: boolean
}

export function ChunkSummary({
  chunkCount,
  currentChunk,
  awaitingChunkInput,
}: ChunkSummaryProps) {
  return (
    <div className="metric-card metric-card-wide">
      <div className="mb-3 flex items-center justify-between gap-3">
        <p className="panel-title">Chunk Flow</p>
        <div className="metric-tag">{chunkCount} chunks</div>
      </div>

      <div className="space-y-2">
        <p className="text-sm leading-7 text-base-content/80">
          {currentChunk ?? 'Start the session to see the active chunk here.'}
        </p>
        <div className="metric-tag metric-tag-active">
          {awaitingChunkInput ? 'Waiting for typed match' : 'Speaking'}
        </div>
      </div>
    </div>
  )
}
