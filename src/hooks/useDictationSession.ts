import { useEffect, useMemo, useRef, useState, type KeyboardEvent } from 'react';
import type { PlaybackMode } from '@lib/appSettings';
import type { SpeechStatus } from '@lib/SpeechEngine';
import { isChunkComplete } from '@lib/sessionProgress';
import { splitIntoChunks } from '@lib/splitIntoChunks';

type UseDictationSessionOptions = {
  playbackMode: PlaybackMode;
  text: string;
  typedText: string;
  status: SpeechStatus;
  speak: (text: string) => void;
  pause: () => void;
  resume: () => void;
  stop: () => void;
  clearSpeechError: () => void;
  resetTypedText: () => void;
  onSessionStart?: () => void;
  onSessionComplete?: () => void;
};

export function useDictationSession({
  playbackMode,
  text,
  typedText,
  status,
  speak,
  pause,
  resume,
  stop,
  clearSpeechError,
  resetTypedText,
  onSessionStart,
  onSessionComplete,
}: UseDictationSessionOptions) {
  const [error, setError] = useState<string | null>(null);
  const [currentChunkIndex, setCurrentChunkIndex] = useState(-1);
  const [sessionActive, setSessionActive] = useState(false);
  const [sessionStarted, setSessionStarted] = useState(false);
  const [allChunksSpoken, setAllChunksSpoken] = useState(false);
  const speakRef = useRef(speak);
  const pauseRef = useRef(pause);
  const resumeRef = useRef(resume);
  const stopRef = useRef(stop);
  const clearSpeechErrorRef = useRef(clearSpeechError);
  const resetTypedTextRef = useRef(resetTypedText);
  const onSessionStartRef = useRef(onSessionStart);
  const onSessionCompleteRef = useRef(onSessionComplete);
  const chunks = useMemo(() => splitIntoChunks(text), [text]);

  useEffect(() => {
    speakRef.current = speak;
    pauseRef.current = pause;
    resumeRef.current = resume;
    stopRef.current = stop;
    clearSpeechErrorRef.current = clearSpeechError;
    resetTypedTextRef.current = resetTypedText;
    onSessionStartRef.current = onSessionStart;
    onSessionCompleteRef.current = onSessionComplete;
  }, [
    clearSpeechError,
    onSessionComplete,
    onSessionStart,
    pause,
    resetTypedText,
    resume,
    speak,
    stop,
  ]);

  function speakChunk(index: number) {
    const nextChunk = chunks[index];
    if (!nextChunk) {
      return;
    }

    speakRef.current(nextChunk);
  }

  const awaitingChunkInput =
    playbackMode === 'chunk-gated' &&
    sessionActive &&
    status === 'completed' &&
    currentChunkIndex >= 0;

  useEffect(() => {
    if (!awaitingChunkInput || currentChunkIndex < 0) {
      return;
    }

    if (!isChunkComplete(typedText, chunks, currentChunkIndex)) {
      return;
    }

    const timeoutId = window.setTimeout(() => {
      if (currentChunkIndex >= chunks.length - 1) {
        setSessionActive(false);
        onSessionCompleteRef.current?.();
        return;
      }

      const nextChunkIndex = currentChunkIndex + 1;
      const nextChunk = chunks[nextChunkIndex];
      if (!nextChunk) {
        setSessionActive(false);
        return;
      }

      setCurrentChunkIndex(nextChunkIndex);
      speakRef.current(nextChunk);
    }, 0);

    return () => {
      window.clearTimeout(timeoutId);
    };
  }, [awaitingChunkInput, chunks, currentChunkIndex, typedText]);

  useEffect(() => {
    if (
      playbackMode !== 'continuous' ||
      !sessionActive ||
      status !== 'completed' ||
      currentChunkIndex < 0
    ) {
      return;
    }

    const timeoutId = window.setTimeout(() => {
      if (currentChunkIndex >= chunks.length - 1) {
        setAllChunksSpoken(true);
        return;
      }

      const nextChunkIndex = currentChunkIndex + 1;
      const nextChunk = chunks[nextChunkIndex];
      if (!nextChunk) {
        setAllChunksSpoken(true);
        return;
      }

      setCurrentChunkIndex(nextChunkIndex);
      speakRef.current(nextChunk);
    }, 0);

    return () => {
      window.clearTimeout(timeoutId);
    };
  }, [chunks, currentChunkIndex, playbackMode, sessionActive, status]);

  useEffect(() => {
    if (
      playbackMode !== 'continuous' ||
      !sessionActive ||
      !allChunksSpoken ||
      currentChunkIndex < 0 ||
      !isChunkComplete(typedText, chunks, currentChunkIndex)
    ) {
      return;
    }

    const timeoutId = window.setTimeout(() => {
      setSessionActive(false);
      onSessionCompleteRef.current?.();
    }, 0);

    return () => {
      window.clearTimeout(timeoutId);
    };
  }, [allChunksSpoken, chunks, currentChunkIndex, playbackMode, sessionActive, typedText]);

  function startSession() {
    if (sessionStarted) {
      return;
    }

    if (!chunks.length) {
      setError('Please provide text before starting dictation.');
      return;
    }

    setError(null);
    clearSpeechErrorRef.current();
    setSessionStarted(true);
    resetTypedTextRef.current();
    setSessionActive(true);
    setAllChunksSpoken(false);
    setCurrentChunkIndex(0);
    onSessionStartRef.current?.();
    speakChunk(0);
  }

  function pauseSession() {
    pauseRef.current();
  }

  function repeatCurrentChunk() {
    if (!sessionActive || currentChunkIndex < 0) {
      return;
    }

    clearSpeechErrorRef.current();
    speakChunk(currentChunkIndex);
  }

  function resumeSession() {
    resumeRef.current();
  }

  function resetSession() {
    setSessionStarted(false);
    setSessionActive(false);
    setAllChunksSpoken(false);
    setCurrentChunkIndex(-1);
    resetTypedTextRef.current();
    setError(null);
    clearSpeechErrorRef.current();
    stopRef.current();
  }

  function handleTypingKeyDown(event: KeyboardEvent<HTMLTextAreaElement>) {
    if (event.key === 'Enter' && !sessionActive) {
      event.preventDefault();
      startSession();
    }
  }

  const isSpeaking = status === 'speaking';
  const isPaused = status === 'paused';
  const canStart = text.trim().length > 0 && !sessionActive && !sessionStarted;
  const currentChunk = currentChunkIndex >= 0 ? chunks[currentChunkIndex] : null;
  const sessionLocked = sessionActive || sessionStarted;

  return {
    error,
    chunks,
    currentChunk,
    sessionActive,
    isSpeaking,
    isPaused,
    canStart,
    awaitingChunkInput,
    playbackMode,
    sessionLocked,
    startSession,
    pauseSession,
    repeatCurrentChunk,
    resumeSession,
    resetSession,
    handleTypingKeyDown,
  };
}
