export type InputCaptureEventType = 'keydown' | 'beforeinput' | 'input' | 'keyup';

export type CapturedInputEvent = {
  type: InputCaptureEventType;
  timestamp: number;
  value: string;
  key: string | null;
  data: string | null;
  inputType: string | null;
  selectionStart: number | null;
  selectionEnd: number | null;
  repeat: boolean;
  isComposing: boolean;
  altKey: boolean;
  ctrlKey: boolean;
  metaKey: boolean;
  shiftKey: boolean;
};

export type InputCaptureSummary = {
  eventCount: number;
  keydownCount: number;
  inputCount: number;
  lastTimestamp: number | null;
};

export function createInputCaptureBuffer(now: () => number) {
  let events: CapturedInputEvent[] = [];

  function record(event: Omit<CapturedInputEvent, 'timestamp'>) {
    const capturedEvent: CapturedInputEvent = {
      ...event,
      timestamp: now(),
    };

    events = [...events, capturedEvent];
    return capturedEvent;
  }

  function getEvents() {
    return events.slice();
  }

  function clear() {
    events = [];
  }

  function getSummary(): InputCaptureSummary {
    return {
      eventCount: events.length,
      keydownCount: events.filter((event) => event.type === 'keydown').length,
      inputCount: events.filter((event) => event.type === 'input').length,
      lastTimestamp: events.at(-1)?.timestamp ?? null,
    };
  }

  return {
    record,
    getEvents,
    getSummary,
    clear,
  };
}
