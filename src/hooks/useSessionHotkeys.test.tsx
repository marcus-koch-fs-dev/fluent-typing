import { renderHook } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { useSessionHotkeys } from './useSessionHotkeys';

describe('useSessionHotkeys', () => {
  it('repeats the current chunk on Shift+Backspace while the session is active', () => {
    const onRepeatChunk = vi.fn();

    renderHook(() =>
      useSessionHotkeys({
        sessionActive: true,
        onRepeatChunk,
      })
    );

    window.dispatchEvent(new KeyboardEvent('keydown', { key: 'Backspace', shiftKey: true }));

    expect(onRepeatChunk).toHaveBeenCalledTimes(1);
  });

  it('ignores Shift+Backspace when there is no active session', () => {
    const onRepeatChunk = vi.fn();

    renderHook(() =>
      useSessionHotkeys({
        sessionActive: false,
        onRepeatChunk,
      })
    );

    window.dispatchEvent(new KeyboardEvent('keydown', { key: 'Backspace', shiftKey: true }));

    expect(onRepeatChunk).not.toHaveBeenCalled();
  });

  it('ignores a plain Backspace press', () => {
    const onRepeatChunk = vi.fn();

    renderHook(() =>
      useSessionHotkeys({
        sessionActive: true,
        onRepeatChunk,
      })
    );

    window.dispatchEvent(new KeyboardEvent('keydown', { key: 'Backspace' }));

    expect(onRepeatChunk).not.toHaveBeenCalled();
  });
});
