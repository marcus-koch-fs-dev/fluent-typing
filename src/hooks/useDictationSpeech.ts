import { useEffect, useRef, useState } from 'react';
import {
  createDictationController,
  type DictationController,
} from '@lib/createDictationController';
import { createWebSpeechEngine } from '@lib/createWebSpeechEngine';
import type { SpeechStatus, SpeechVoice } from '@lib/SpeechEngine';
import { pickBestVoice } from '@lib/pickBestVoice';

export function useDictationSpeech() {
  const [status, setStatus] = useState<SpeechStatus>('idle');
  const [error, setError] = useState<string | null>(null);
  const [voices, setVoices] = useState<SpeechVoice[]>([]);
  const [language, setLanguage] = useState(
    typeof navigator !== 'undefined' ? navigator.language : 'en-US'
  );
  const [voiceURI, setVoiceURI] = useState('');
  const [rate, setRate] = useState(0.95);
  const [pitch, setPitch] = useState(1);
  const controllerRef = useRef<DictationController | null>(null);

  useEffect(() => {
    const engine = createWebSpeechEngine();
    const controller = createDictationController(engine, {
      onStatusChange(nextStatus) {
        setStatus(nextStatus);
        if (nextStatus !== 'error') {
          setError(null);
        }
      },
      onError(message) {
        setError(message);
      },
    });

    controllerRef.current = controller;

    function refreshVoices() {
      setVoices(engine.listVoices());
    }

    refreshVoices();
    const unsubscribeVoices = engine.onVoicesChanged(refreshVoices);

    return () => {
      unsubscribeVoices();
      controller.dispose();
      controllerRef.current = null;
    };
  }, []);

  const selectedVoice = pickBestVoice(voices, language, voiceURI);
  const activeLanguage = selectedVoice?.lang ?? language;
  const activeVoiceURI = selectedVoice?.voiceURI ?? voiceURI;

  function handleLanguageChange(nextLanguage: string) {
    setLanguage(nextLanguage);
    setVoiceURI('');
  }

  function handleVoiceChange(nextVoiceURI: string) {
    setVoiceURI(nextVoiceURI);

    const voice = voices.find((entry) => entry.voiceURI === nextVoiceURI);
    if (voice) {
      setLanguage(voice.lang);
    }
  }

  function speak(text: string) {
    setError(null);
    controllerRef.current?.start(text, {
      lang: activeLanguage,
      voiceURI: activeVoiceURI || undefined,
      rate,
      pitch,
    });
  }

  function pause() {
    controllerRef.current?.pause();
  }

  function resume() {
    controllerRef.current?.resume();
  }

  function stop() {
    controllerRef.current?.stop();
  }

  function clearError() {
    setError(null);
  }

  const languages = [...new Set(voices.map((voice) => voice.lang))].sort();
  const voicesForLanguage = voices.filter((voice) => voice.lang === activeLanguage);

  return {
    status,
    error,
    clearError,
    languages,
    language: activeLanguage,
    setLanguage: handleLanguageChange,
    voiceURI: activeVoiceURI,
    setVoiceURI: handleVoiceChange,
    voices,
    voicesForLanguage,
    rate,
    setRate,
    pitch,
    setPitch,
    speak,
    pause,
    resume,
    stop,
  };
}
