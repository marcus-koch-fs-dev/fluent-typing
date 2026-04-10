import { useEffect, useRef, useState } from 'react'
import {
  createDictationController,
  type DictationController,
} from './features/dictation/createDictationController'
import { createWebSpeechEngine } from './features/dictation/speech/createWebSpeechEngine'
import type { SpeechStatus, SpeechVoice } from './features/dictation/speech/SpeechEngine'
import './App.css'

const DEFAULT_TEXT =
  'The clearest ideas arrive when your hands can keep up with your hearing.'
const LOCAL_STORAGE_KEY = 'fluent-typing.current-text'

function App() {
  const [text, setText] = useState(DEFAULT_TEXT)
  const [status, setStatus] = useState<SpeechStatus>('idle')
  const [error, setError] = useState<string | null>(null)
  const [voices, setVoices] = useState<SpeechVoice[]>([])
  const [language, setLanguage] = useState(
    typeof navigator !== 'undefined' ? navigator.language : 'en-US',
  )
  const [voiceURI, setVoiceURI] = useState('')
  const [rate, setRate] = useState(0.95)
  const [pitch, setPitch] = useState(1)
  const controllerRef = useRef<DictationController | null>(null)

  useEffect(() => {
    const storedText = localStorage.getItem(LOCAL_STORAGE_KEY)
    if (storedText && storedText.trim().length > 0) {
      setText(storedText)
    }
  }, [])

  useEffect(() => {
    localStorage.setItem(LOCAL_STORAGE_KEY, text)
  }, [text])

  useEffect(() => {
    const engine = createWebSpeechEngine()

    const controller = createDictationController(engine, {
      onStatusChange(nextStatus) {
        setStatus(nextStatus)
        if (nextStatus !== 'error') {
          setError(null)
        }
      },
      onError(message) {
        setError(message)
      },
    })

    controllerRef.current = controller

    function refreshVoices() {
      setVoices(engine.listVoices())
    }

    refreshVoices()
    const unsubscribeVoices = engine.onVoicesChanged(refreshVoices)

    return () => {
      unsubscribeVoices()
      controller.dispose()
      controllerRef.current = null
    }
  }, [])

  useEffect(() => {
    if (!voices.length) {
      return
    }

    if (!voiceURI) {
      const bestMatch =
        voices.find((voice) => voice.lang === language) ??
        voices.find((voice) => voice.lang.startsWith(language.split('-')[0])) ??
        voices.find((voice) => voice.default) ??
        voices[0]

      if (bestMatch) {
        setVoiceURI(bestMatch.voiceURI)
        setLanguage(bestMatch.lang)
      }
    }
  }, [voices, voiceURI, language])

  function handlePlay() {
    controllerRef.current?.start(text, {
      lang: language,
      voiceURI: voiceURI || undefined,
      rate,
      pitch,
    })
  }

  function handlePause() {
    controllerRef.current?.pause()
  }

  function handleResume() {
    controllerRef.current?.resume()
  }

  function handleStop() {
    controllerRef.current?.stop()
  }

  const isSpeaking = status === 'speaking'
  const isPaused = status === 'paused'
  const canPlay = text.trim().length > 0 && status !== 'speaking'
  const languages = [...new Set(voices.map((voice) => voice.lang))].sort()
  const voicesForLanguage = voices.filter((voice) => voice.lang === language)

  return (
    <main className="shell">
      <header className="header">
        <p className="eyebrow">Core Feature 01</p>
        <h1>Dictation Playback</h1>
        <p className="lede">
          Paste text, store it locally, and control playback using the browser speech API.
        </p>
      </header>

      <section className="panel">
        <label htmlFor="dictation-text" className="label">
          Dictation text
        </label>
        <textarea
          id="dictation-text"
          className="text-input"
          value={text}
          onChange={(event) => setText(event.target.value)}
          placeholder="Paste your training text here..."
          spellCheck={false}
        />

        <div className="controls">
          <button type="button" onClick={handlePlay} disabled={!canPlay}>
            Play
          </button>
          <button type="button" onClick={handlePause} disabled={!isSpeaking}>
            Pause
          </button>
          <button type="button" onClick={handleResume} disabled={!isPaused}>
            Resume
          </button>
          <button type="button" onClick={handleStop} disabled={status === 'idle'}>
            Stop
          </button>
        </div>

        <div className="settings-grid">
          <label className="field">
            <span>Language</span>
            <select value={language} onChange={(event) => setLanguage(event.target.value)}>
              {!languages.length ? <option value={language}>{language}</option> : null}
              {languages.map((entry) => (
                <option key={entry} value={entry}>
                  {entry}
                </option>
              ))}
            </select>
          </label>

          <label className="field">
            <span>Voice</span>
            <select value={voiceURI} onChange={(event) => setVoiceURI(event.target.value)}>
              {!voicesForLanguage.length ? (
                <option value="">
                  {voices.length ? 'Select language first' : 'No voices available'}
                </option>
              ) : null}
              {voicesForLanguage.map((voice) => (
                <option key={voice.voiceURI} value={voice.voiceURI}>
                  {voice.name}
                </option>
              ))}
            </select>
          </label>

          <label className="field">
            <span>Rate: {rate.toFixed(2)}</span>
            <input
              type="range"
              min="0.7"
              max="1.15"
              step="0.01"
              value={rate}
              onChange={(event) => setRate(Number(event.target.value))}
            />
          </label>

          <label className="field">
            <span>Pitch: {pitch.toFixed(2)}</span>
            <input
              type="range"
              min="0.8"
              max="1.2"
              step="0.01"
              value={pitch}
              onChange={(event) => setPitch(Number(event.target.value))}
            />
          </label>
        </div>

        <div className="status-row">
          <strong>Status:</strong> <span>{status}</span>
        </div>

        {error ? (
          <p className="error" role="alert">
            {error}
          </p>
        ) : null}
      </section>
    </main>
  )
}

export default App
