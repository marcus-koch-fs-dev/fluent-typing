import { describe, expect, it } from 'vitest';
import { createInputCaptureBuffer } from './inputCapture';

describe('createInputCaptureBuffer', () => {
  it('records input events in order with timestamps', () => {
    let now = 100;
    const buffer = createInputCaptureBuffer(() => now++);

    buffer.record({
      type: 'keydown',
      value: '',
      key: 'a',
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
    });
    buffer.record({
      type: 'input',
      value: 'a',
      key: null,
      data: 'a',
      inputType: 'insertText',
      selectionStart: 1,
      selectionEnd: 1,
      repeat: false,
      isComposing: false,
      altKey: false,
      ctrlKey: false,
      metaKey: false,
      shiftKey: false,
    });

    expect(buffer.getEvents()).toEqual([
      expect.objectContaining({ type: 'keydown', key: 'a', timestamp: 100 }),
      expect.objectContaining({ type: 'input', value: 'a', timestamp: 101 }),
    ]);
    expect(buffer.getSummary()).toEqual({
      eventCount: 2,
      keydownCount: 1,
      inputCount: 1,
      lastTimestamp: 101,
    });
  });

  it('clears recorded events', () => {
    const buffer = createInputCaptureBuffer(() => 1);

    buffer.record({
      type: 'keyup',
      value: 'a',
      key: 'a',
      data: null,
      inputType: null,
      selectionStart: 1,
      selectionEnd: 1,
      repeat: false,
      isComposing: false,
      altKey: false,
      ctrlKey: false,
      metaKey: false,
      shiftKey: false,
    });

    buffer.clear();

    expect(buffer.getEvents()).toEqual([]);
    expect(buffer.getSummary()).toEqual({
      eventCount: 0,
      keydownCount: 0,
      inputCount: 0,
      lastTimestamp: null,
    });
  });
});
