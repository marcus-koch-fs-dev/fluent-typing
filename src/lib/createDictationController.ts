import type { SpeechEngine, SpeechOptions, SpeechStatus } from './SpeechEngine';

type DictationControllerEvents = {
  onStatusChange?: (status: SpeechStatus) => void;
  onError?: (message: string) => void;
};

export type DictationController = {
  start: (text: string, options?: SpeechOptions) => void;
  pause: () => void;
  resume: () => void;
  stop: () => void;
  dispose: () => void;
};

export function createDictationController(
  speech: SpeechEngine,
  events: DictationControllerEvents = {}
): DictationController {
  let status: SpeechStatus = 'idle';

  function setStatus(nextStatus: SpeechStatus) {
    status = nextStatus;
    events.onStatusChange?.(nextStatus);
  }

  return {
    start(text: string, options?: SpeechOptions) {
      if (!speech.supported) {
        setStatus('error');
        events.onError?.('Speech synthesis is not supported in this browser.');
        return;
      }

      speech.speak({
        text,
        options,
        onStart: () => {
          setStatus('speaking');
        },
        onEnd: () => {
          setStatus('completed');
        },
        onError: (message) => {
          setStatus('error');
          events.onError?.(message);
        },
      });
    },
    pause() {
      if (status !== 'speaking') {
        return;
      }

      speech.pause();
      setStatus('paused');
    },
    resume() {
      if (status !== 'paused') {
        return;
      }

      speech.resume();
      setStatus('speaking');
    },
    stop() {
      speech.stop();
      setStatus('idle');
    },
    dispose() {
      speech.dispose();
      setStatus('idle');
    },
  };
}
