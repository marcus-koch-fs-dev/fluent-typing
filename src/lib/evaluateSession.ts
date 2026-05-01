import { normalizeSessionText } from './sessionProgress';
import type { CapturedInputEvent } from './inputCapture';
import type { SessionMetrics, SessionResult } from './sessionResult';

type EvaluateSessionOptions = {
  sourceText: string;
  typedText: string;
  startedAt: number;
  completedAt: number;
  capturedEvents: CapturedInputEvent[];
};

function clampPercentage(value: number) {
  return Math.max(0, Math.min(100, value));
}

function roundMetric(value: number) {
  return Math.round(value * 10) / 10;
}

function getLevenshteinDistance(source: string, target: string) {
  const rows = source.length + 1;
  const columns = target.length + 1;
  const matrix = Array.from({ length: rows }, () => Array<number>(columns).fill(0));

  for (let row = 0; row < rows; row += 1) {
    matrix[row][0] = row;
  }

  for (let column = 0; column < columns; column += 1) {
    matrix[0][column] = column;
  }

  for (let row = 1; row < rows; row += 1) {
    for (let column = 1; column < columns; column += 1) {
      const substitutionCost = source[row - 1] === target[column - 1] ? 0 : 1;

      matrix[row][column] = Math.min(
        matrix[row - 1][column] + 1,
        matrix[row][column - 1] + 1,
        matrix[row - 1][column - 1] + substitutionCost
      );
    }
  }

  return matrix[source.length][target.length];
}

export function calculateSessionMetrics({
  sourceText,
  typedText,
  startedAt,
  completedAt,
  capturedEvents,
}: EvaluateSessionOptions): SessionMetrics {
  const normalizedSourceText = normalizeSessionText(sourceText);
  const normalizedTypedText = normalizeSessionText(typedText);
  const sourceLength = normalizedSourceText.length;
  const typedLength = normalizedTypedText.length;
  const durationMs = Math.max(0, completedAt - startedAt);
  const durationMinutes = durationMs > 0 ? durationMs / 60000 : 0;
  const errorCount = getLevenshteinDistance(normalizedSourceText, normalizedTypedText);
  const matchedCharacters = Math.max(0, sourceLength - errorCount);
  const accuracy = sourceLength > 0 ? clampPercentage((matchedCharacters / sourceLength) * 100) : 0;
  const completion = sourceLength > 0 ? clampPercentage((typedLength / sourceLength) * 100) : 0;
  const wpm = durationMinutes > 0 ? (typedLength / 5) * (1 / durationMinutes) : 0;
  const keydownCount = capturedEvents.filter((event) => event.type === 'keydown').length;

  return {
    accuracy: roundMetric(accuracy),
    completion: roundMetric(completion),
    wpm: roundMetric(wpm),
    errorCount,
    inputEventCount: capturedEvents.length,
    keydownCount,
  };
}

export function createSessionResult(
  options: EvaluateSessionOptions & {
    modeId?: 'dictation';
    now?: () => number;
  }
): SessionResult {
  const createdAt = options.now?.() ?? Date.now();
  const metrics = calculateSessionMetrics(options);

  return {
    id: `session-${createdAt}`,
    modeId: options.modeId ?? 'dictation',
    createdAt,
    startedAt: options.startedAt,
    completedAt: options.completedAt,
    durationMs: Math.max(0, options.completedAt - options.startedAt),
    sourceText: options.sourceText,
    typedText: options.typedText,
    metrics,
    capturedEvents: options.capturedEvents,
  };
}
