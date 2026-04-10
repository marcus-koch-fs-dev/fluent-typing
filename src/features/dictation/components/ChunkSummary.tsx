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
    <div className="chunk-summary">
      <strong>Chunks:</strong> <span>{chunkCount}</span>
      {currentChunk ? (
        <>
          <strong>Current:</strong> <span>{currentChunk}</span>
          <strong>Gate:</strong>{' '}
          <span>{awaitingChunkInput ? 'Waiting for exact typed chunk' : 'Speaking'}</span>
        </>
      ) : null}
    </div>
  )
}
