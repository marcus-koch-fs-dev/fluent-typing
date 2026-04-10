type ChunkSummaryProps = {
  chunkCount: number
  currentChunk: string | null
}

export function ChunkSummary({ chunkCount, currentChunk }: ChunkSummaryProps) {
  return (
    <div className="chunk-summary">
      <strong>Chunks:</strong> <span>{chunkCount}</span>
      {currentChunk ? (
        <>
          <strong>Current:</strong> <span>{currentChunk}</span>
        </>
      ) : null}
    </div>
  )
}
