function normalizeWhitespace(text: string) {
  return text.replace(/\s+/g, ' ').trim();
}

function splitByWordLimit(segment: string, maxWords: number) {
  const words = segment.split(' ');
  const chunks: string[] = [];

  for (let index = 0; index < words.length; index += maxWords) {
    chunks.push(words.slice(index, index + maxWords).join(' '));
  }

  return chunks;
}

export function splitIntoChunks(text: string, maxWords = 6) {
  const normalized = normalizeWhitespace(text);
  if (!normalized.length) {
    return [];
  }

  const tokens = normalized.match(/[^.!?:,;]+[.!?:,;"]*|[^.!?:,;]+/g) ?? [];
  const chunks: string[] = [];
  let buffer = '';
  let wordCount = 0;

  for (const token of tokens) {
    const part = token.trim();
    if (!part) {
      continue;
    }

    const nextBuffer = buffer ? `${buffer} ${part}` : part;
    const nextWordCount = nextBuffer.split(' ').length;
    const hardBoundary = /[.!?:]["']?$/.test(part);
    const softBoundary = /[,;]["']?$/.test(part);

    buffer = nextBuffer;
    wordCount = nextWordCount;

    if (hardBoundary || (softBoundary && wordCount >= maxWords) || wordCount >= maxWords) {
      const splitChunks = splitByWordLimit(buffer, maxWords);
      chunks.push(...splitChunks.map((entry) => entry.trim()).filter(Boolean));
      buffer = '';
      wordCount = 0;
    }
  }

  if (buffer) {
    const splitChunks = splitByWordLimit(buffer, maxWords);
    chunks.push(...splitChunks.map((entry) => entry.trim()).filter(Boolean));
  }

  return chunks;
}
