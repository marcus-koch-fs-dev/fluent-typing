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
    <div className="rounded-box border border-base-300 bg-base-200/50 p-4">
      <div className="mb-3 flex items-center justify-between gap-3">
        <p className="panel-title">Chunk Flow</p>
        <div className="badge badge-outline">{chunkCount} chunks</div>
      </div>

      <div className="space-y-2">
        <p className="text-sm leading-7 text-base-content/80">
          {currentChunk ?? 'Start the session to see the active chunk here.'}
        </p>
        <div className="badge badge-primary badge-outline">
          {awaitingChunkInput ? 'Waiting for typed match' : 'Speaking'}
        </div>
      </div>
    </div>
  )
}
