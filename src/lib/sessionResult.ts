import type { CapturedInputEvent } from './inputCapture';

export type SessionMetrics = {
  accuracy: number;
  completion: number;
  wpm: number;
  errorCount: number;
  inputEventCount: number;
  keydownCount: number;
};

export type SessionResult = {
  id: string;
  modeId: 'dictation';
  createdAt: number;
  startedAt: number;
  completedAt: number;
  durationMs: number;
  sourceText: string;
  typedText: string;
  metrics: SessionMetrics;
  capturedEvents: CapturedInputEvent[];
};
