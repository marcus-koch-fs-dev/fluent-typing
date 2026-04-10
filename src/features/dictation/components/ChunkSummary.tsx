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
    <div className="rounded-box border border-base-300 bg-base-200/60 p-4">
      <div className="mb-3 flex items-center justify-between gap-3">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.24em] text-base-content/60">
            Chunk Flow
          </p>
          <h3 className="text-lg font-semibold">Current dictation segment</h3>
        </div>
        <div className="badge badge-outline badge-lg">{chunkCount} chunks</div>
      </div>

      <div className="space-y-3">
        <p className="text-sm leading-7 text-base-content/80">
          {currentChunk ?? 'Start the session to see the active chunk here.'}
        </p>
        <div className="badge badge-soft badge-primary">
          {awaitingChunkInput ? 'Waiting for typed match' : 'Speaking'}
        </div>
      </div>
    </div>
  )
}
