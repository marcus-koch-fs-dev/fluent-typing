import { describe, expect, it } from 'vitest';
import { calculateSessionMetrics, createSessionResult } from './evaluateSession';

describe('evaluateSession', () => {
  it('calculates basic session metrics', () => {
    const metrics = calculateSessionMetrics({
      sourceText: 'hello world',
      typedText: 'hello wurld',
      startedAt: 0,
      completedAt: 30000,
      capturedEvents: [
        {
          type: 'keydown',
          timestamp: 1,
          value: '',
          key: 'h',
          data: null,
          inputType: null,
          selectionStart: 0,
          selectionEnd: 0,
          repeat: false,
          isComposing: false,
          altKey: false,
          ctrlKey: false,
          metaKey: false,
          shiftKey: false,
        },
        {
          type: 'input',
          timestamp: 2,
          value: 'hello wurld',
          key: null,
          data: 'd',
          inputType: 'insertText',
          selectionStart: 11,
          selectionEnd: 11,
          repeat: false,
          isComposing: false,
          altKey: false,
          ctrlKey: false,
          metaKey: false,
          shiftKey: false,
        },
      ],
    });

    expect(metrics).toEqual({
      accuracy: 90.9,
      completion: 100,
      wpm: 4.4,
      errorCount: 1,
      inputEventCount: 2,
      keydownCount: 1,
    });
  });

  it('creates a persistable session result', () => {
    const result = createSessionResult({
      sourceText: 'abc',
      typedText: 'abc',
      startedAt: 100,
      completedAt: 1100,
      capturedEvents: [],
      now: () => 2000,
    });

    expect(result).toEqual({
      id: 'session-2000',
      modeId: 'dictation',
      createdAt: 2000,
      startedAt: 100,
      completedAt: 1100,
      durationMs: 1000,
      sourceText: 'abc',
      typedText: 'abc',
      metrics: {
        accuracy: 100,
        completion: 100,
        wpm: 36,
        errorCount: 0,
        inputEventCount: 0,
        keydownCount: 0,
      },
      capturedEvents: [],
    });
  });
});
