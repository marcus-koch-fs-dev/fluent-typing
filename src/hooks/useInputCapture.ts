import { useState, type FormEvent, type KeyboardEvent } from 'react';
import { createInputCaptureBuffer, type CapturedInputEvent } from '@lib/inputCapture';

type UseInputCaptureOptions = {
  value: string;
  onValueChange: (value: string) => void;
};

function getEventTimestamp() {
  return performance.now();
}

function createEmptyEvent(type: CapturedInputEvent['type'], value: string) {
  return {
    type,
    value,
    key: null,
    data: null,
    inputType: null,
    selectionStart: null,
    selectionEnd: null,
    repeat: false,
    isComposing: false,
    altKey: false,
    ctrlKey: false,
    metaKey: false,
    shiftKey: false,
  };
}

export function useInputCapture({ value, onValueChange }: UseInputCaptureOptions) {
  const [buffer] = useState(() => createInputCaptureBuffer(getEventTimestamp));
  const [eventCount, setEventCount] = useState(0);
  const [keydownCount, setKeydownCount] = useState(0);
  const [lastTimestamp, setLastTimestamp] = useState<number | null>(null);

  function syncSummary() {
    const summary = buffer.getSummary();
    setEventCount(summary.eventCount);
    setKeydownCount(summary.keydownCount);
    setLastTimestamp(summary.lastTimestamp);
  }

  function captureEvent(event: Omit<CapturedInputEvent, 'timestamp'>) {
    buffer.record(event);
    syncSummary();
  }

  function handleChange(nextValue: string) {
    onValueChange(nextValue);
  }

  function handleKeyDown(event: KeyboardEvent<HTMLTextAreaElement>) {
    captureEvent({
      ...createEmptyEvent('keydown', event.currentTarget.value),
      key: event.key,
      selectionStart: event.currentTarget.selectionStart,
      selectionEnd: event.currentTarget.selectionEnd,
      repeat: event.repeat,
      isComposing: event.nativeEvent.isComposing,
      altKey: event.altKey,
      ctrlKey: event.ctrlKey,
      metaKey: event.metaKey,
      shiftKey: event.shiftKey,
    });
  }

  function handleBeforeInput(event: FormEvent<HTMLTextAreaElement>) {
    const nativeEvent = event.nativeEvent as InputEvent;

    captureEvent({
      ...createEmptyEvent('beforeinput', event.currentTarget.value),
      data: nativeEvent.data,
      inputType: nativeEvent.inputType,
      selectionStart: event.currentTarget.selectionStart,
      selectionEnd: event.currentTarget.selectionEnd,
      isComposing: nativeEvent.isComposing,
    });
  }

  function handleInput(event: FormEvent<HTMLTextAreaElement>) {
    const nativeEvent = event.nativeEvent as InputEvent;

    captureEvent({
      ...createEmptyEvent('input', event.currentTarget.value),
      data: nativeEvent.data,
      inputType: nativeEvent.inputType,
      selectionStart: event.currentTarget.selectionStart,
      selectionEnd: event.currentTarget.selectionEnd,
      isComposing: nativeEvent.isComposing,
    });
  }

  function handleKeyUp(event: KeyboardEvent<HTMLTextAreaElement>) {
    captureEvent({
      ...createEmptyEvent('keyup', event.currentTarget.value),
      key: event.key,
      selectionStart: event.currentTarget.selectionStart,
      selectionEnd: event.currentTarget.selectionEnd,
      repeat: event.repeat,
      isComposing: event.nativeEvent.isComposing,
      altKey: event.altKey,
      ctrlKey: event.ctrlKey,
      metaKey: event.metaKey,
      shiftKey: event.shiftKey,
    });
  }

  function resetCapture() {
    buffer.clear();
    setEventCount(0);
    setKeydownCount(0);
    setLastTimestamp(null);
  }

  return {
    typedText: value,
    eventCount,
    keydownCount,
    lastTimestamp,
    getCapturedEvents: () => buffer.getEvents(),
    handleChange,
    handleKeyDown,
    handleBeforeInput,
    handleInput,
    handleKeyUp,
    resetCapture,
  };
}
