import type { SpeechEngine, SpeechRequest, SpeechVoice } from './SpeechEngine';

function createNotSupportedEngine(): SpeechEngine {
  return {
    supported: false,
    listVoices() {
      return [];
    },
    onVoicesChanged() {
      return () => {};
    },
    speak(request: SpeechRequest) {
      request.onError?.('Speech synthesis is not supported in this browser.');
    },
    pause() {},
    resume() {},
    stop() {},
    dispose() {},
  };
}

export function createWebSpeechEngine(): SpeechEngine {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
    return createNotSupportedEngine();
  }

  const synth = window.speechSynthesis;
  let currentUtterance: SpeechSynthesisUtterance | null = null;

  function mapVoices(): SpeechVoice[] {
    return synth.getVoices().map((voice) => ({
      name: voice.name,
      lang: voice.lang,
      voiceURI: voice.voiceURI,
      default: voice.default,
    }));
  }

  function clamp(value: number, min: number, max: number) {
    return Math.min(max, Math.max(min, value));
  }

  return {
    supported: true,
    listVoices() {
      return mapVoices();
    },
    onVoicesChanged(listener: () => void) {
      synth.addEventListener('voiceschanged', listener);
      return () => {
        synth.removeEventListener('voiceschanged', listener);
      };
    },
    speak(request: SpeechRequest) {
      const trimmedText = request.text.trim();
      if (!trimmedText.length) {
        request.onError?.('Please provide text before starting playback.');
        return;
      }

      synth.cancel();
      const utterance = new SpeechSynthesisUtterance(trimmedText);
      currentUtterance = utterance;
      const options = request.options;

      if (options?.lang) {
        utterance.lang = options.lang;
      }

      if (typeof options?.rate === 'number') {
        utterance.rate = clamp(options.rate, 0.5, 2);
      }

      if (typeof options?.pitch === 'number') {
        utterance.pitch = clamp(options.pitch, 0, 2);
      }

      if (options?.voiceURI) {
        const matchedVoice = synth.getVoices().find((voice) => voice.voiceURI === options.voiceURI);
        if (matchedVoice) {
          utterance.voice = matchedVoice;
          utterance.lang = matchedVoice.lang;
        }
      }

      utterance.onstart = () => {
        request.onStart?.();
      };

      utterance.onend = () => {
        currentUtterance = null;
        request.onEnd?.();
      };

      utterance.onerror = (event) => {
        currentUtterance = null;
        request.onError?.(`Speech playback failed: ${event.error}`);
      };

      synth.speak(utterance);
    },
    pause() {
      if (synth.speaking && !synth.paused) {
        synth.pause();
      }
    },
    resume() {
      if (synth.paused) {
        synth.resume();
      }
    },
    stop() {
      synth.cancel();
      currentUtterance = null;
    },
    dispose() {
      if (currentUtterance) {
        synth.cancel();
        currentUtterance = null;
      }
    },
  };
}
