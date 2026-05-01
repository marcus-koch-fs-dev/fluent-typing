import { renderHook } from '@testing-library/react';
import { act } from 'react';
import { describe, expect, it, vi } from 'vitest';
import { useDictationSession } from './useDictationSession';

describe('useDictationSession', () => {
  it('continues automatically through chunks in continuous playback mode', async () => {
    vi.useFakeTimers();

    const speak = vi.fn();

    const { result, rerender } = renderHook(
      ({ typedText, status }: { typedText: string; status: 'idle' | 'speaking' | 'completed' }) =>
        useDictationSession({
          playbackMode: 'continuous',
          text: 'Alpha. Beta.',
          typedText,
          status,
          speak,
          pause: vi.fn(),
          resume: vi.fn(),
          stop: vi.fn(),
          clearSpeechError: vi.fn(),
          resetTypedText: vi.fn(),
        }),
      {
        initialProps: {
          typedText: '',
          status: 'idle',
        },
      }
    );

    act(() => {
      result.current.startSession();
    });

    expect(speak).toHaveBeenCalledWith('Alpha.');

    rerender({ typedText: '', status: 'completed' });

    await act(async () => {
      vi.runAllTimers();
    });

    expect(speak).toHaveBeenLastCalledWith('Beta.');
    expect(result.current.awaitingChunkInput).toBe(false);

    vi.useRealTimers();
  });

  it('completes continuous playback only after the full text has been typed', async () => {
    vi.useFakeTimers();

    const onSessionComplete = vi.fn();

    const { result, rerender } = renderHook(
      ({ typedText, status }: { typedText: string; status: 'idle' | 'speaking' | 'completed' }) =>
        useDictationSession({
          playbackMode: 'continuous',
          text: 'Alpha. Beta.',
          typedText,
          status,
          speak: vi.fn(),
          pause: vi.fn(),
          resume: vi.fn(),
          stop: vi.fn(),
          clearSpeechError: vi.fn(),
          resetTypedText: vi.fn(),
          onSessionComplete,
        }),
      {
        initialProps: {
          typedText: '',
          status: 'idle',
        },
      }
    );

    act(() => {
      result.current.startSession();
    });

    rerender({ typedText: 'Alpha.', status: 'completed' });

    await act(async () => {
      vi.runAllTimers();
    });

    rerender({ typedText: 'Alpha.', status: 'completed' });

    await act(async () => {
      vi.runAllTimers();
    });

    expect(onSessionComplete).not.toHaveBeenCalled();

    rerender({ typedText: 'Alpha. Beta.', status: 'completed' });

    await act(async () => {
      vi.runAllTimers();
    });

    expect(onSessionComplete).toHaveBeenCalledTimes(1);

    vi.useRealTimers();
  });

  it('repeats the current chunk without changing the chunk index', () => {
    const speak = vi.fn();

    const { result } = renderHook(() =>
      useDictationSession({
        playbackMode: 'chunk-gated',
        text: 'Alpha. Beta.',
        typedText: '',
        status: 'idle',
        speak,
        pause: vi.fn(),
        resume: vi.fn(),
        stop: vi.fn(),
        clearSpeechError: vi.fn(),
        resetTypedText: vi.fn(),
      })
    );

    act(() => {
      result.current.startSession();
    });

    act(() => {
      result.current.repeatCurrentChunk();
    });

    expect(result.current.currentChunk).toBe('Alpha.');
    expect(speak).toHaveBeenNthCalledWith(1, 'Alpha.');
    expect(speak).toHaveBeenNthCalledWith(2, 'Alpha.');
  });
});
