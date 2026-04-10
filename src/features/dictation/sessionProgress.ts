function normalizeWhitespace(text: string) {
  return text.replace(/\s+/g, ' ').trim()
}

export function normalizeSessionText(text: string) {
  return normalizeWhitespace(text)
}

export function getExpectedTypedText(chunks: string[], currentChunkIndex: number) {
  if (currentChunkIndex < 0) {
    return ''
  }

  return normalizeWhitespace(chunks.slice(0, currentChunkIndex + 1).join(' '))
}

export function isChunkComplete(
  typedText: string,
  chunks: string[],
  currentChunkIndex: number,
) {
  const expectedText = getExpectedTypedText(chunks, currentChunkIndex)
  if (!expectedText) {
    return false
  }

  const normalizedTypedText = normalizeWhitespace(typedText)
  return (
    normalizedTypedText === expectedText ||
    normalizedTypedText.startsWith(`${expectedText} `)
  )
}
