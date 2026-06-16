function normalizeWhitespace(text: string) {
  return text.replace(/\s+/g, ' ').trim();
}

export function getSourcePreviewText(content: string, maxWords = 10) {
  const normalized = normalizeWhitespace(content);
  if (!normalized) {
    return '';
  }

  const words = normalized.split(' ');
  return words.slice(0, maxWords).join(' ');
}

export function normalizeSourceTitle(title: string) {
  return title.trim();
}
