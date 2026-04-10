import { useEffect, useRef, useState, type KeyboardEvent } from 'react'
import {
  createDictationController,
  type DictationController,
} from './features/dictation/createDictationController'
import { trainingModes } from './features/dictation/modes'
import { createWebSpeechEngine } from './features/dictation/speech/createWebSpeechEngine'
import type { SpeechStatus, SpeechVoice } from './features/dictation/speech/SpeechEngine'
import { splitIntoChunks } from './features/dictation/splitIntoChunks'
import './App.css'

const DEFAULT_TEXT =
  'The clearest ideas arrive when your hands can keep up with your hearing.'
const LOCAL_STORAGE_KEY = 'fluent-typing.current-text'
const LOCAL_STORAGE_TYPING_KEY = 'fluent-typing.current-typing'
const CHUNK_DELAY_MS = 400

function App() {
  const [text, setText] = useState(DEFAULT_TEXT)
  const [typedText, setTypedText] = useState('')
  const [status, setStatus] = useState<SpeechStatus>('idle')
  const [error, setError] = useState<string | null>(null)
  const [voices, setVoices] = useState<SpeechVoice[]>([])
  const [language, setLanguage] = useState(
    typeof navigator !== 'undefined' ? navigator.language : 'en-US',
  )
  const [voiceURI, setVoiceURI] = useState('')
  const [rate, setRate] = useState(0.95)
  const [pitch, setPitch] = useState(1)
  const [modeId] = useState<'dictation' | 'motorik'>('dictation')
  const [chunks, setChunks] = useState<string[]>([])
  const [currentChunkIndex, setCurrentChunkIndex] = useState(-1)
  const [sessionActive, setSessionActive] = useState(false)
  const controllerRef = useRef<DictationController | null>(null)
  const transitionTimerRef = useRef<number | null>(null)
  const pauseHoldRef = useRef(false)

  useEffect(() => {
    const storedText = localStorage.getItem(LOCAL_STORAGE_KEY)
    if (storedText && storedText.trim().length > 0) {
      setText(storedText)
    }

    const storedTypedText = localStorage.getItem(LOCAL_STORAGE_TYPING_KEY)
    if (storedTypedText) {
      setTypedText(storedTypedText)
    }
  }, [])

  useEffect(() => {
    localStorage.setItem(LOCAL_STORAGE_KEY, text)
  }, [text])

  useEffect(() => {
    localStorage.setItem(LOCAL_STORAGE_TYPING_KEY, typedText)
  }, [typedText])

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
      if (transitionTimerRef.current !== null) {
        window.clearTimeout(transitionTimerRef.current)
      }
      controller.dispose()
      controllerRef.current = null
    }
  }, [])

  useEffect(() => {
    if (!voices.length) {
      return
    }

    const currentVoice = voices.find((voice) => voice.voiceURI === voiceURI)
    if (currentVoice?.lang === language) {
      return
    }

    const bestMatch =
      voices.find((voice) => voice.lang === language) ??
      voices.find((voice) => voice.lang.startsWith(language.split('-')[0])) ??
      voices.find((voice) => voice.default) ??
      voices[0]

    if (bestMatch) {
      setVoiceURI(bestMatch.voiceURI)
      if (!voiceURI) {
        setLanguage(bestMatch.lang)
      }
    }
  }, [voices, voiceURI, language])

  useEffect(() => {
    if (transitionTimerRef.current !== null) {
      window.clearTimeout(transitionTimerRef.current)
      transitionTimerRef.current = null
    }

    controllerRef.current?.stop()
    setChunks(splitIntoChunks(text))
    setCurrentChunkIndex(-1)
    setSessionActive(false)
    pauseHoldRef.current = false
  }, [text])

  useEffect(() => {
    if (!sessionActive || status !== 'completed' || pauseHoldRef.current) {
      return
    }

    if (currentChunkIndex >= chunks.length - 1) {
      setSessionActive(false)
      return
    }

    transitionTimerRef.current = window.setTimeout(() => {
      const nextIndex = currentChunkIndex + 1
      setCurrentChunkIndex(nextIndex)
      speakChunk(nextIndex)
    }, CHUNK_DELAY_MS)

    return () => {
      if (transitionTimerRef.current !== null) {
        window.clearTimeout(transitionTimerRef.current)
        transitionTimerRef.current = null
      }
    }
  }, [chunks.length, currentChunkIndex, sessionActive, status])

  function speakChunk(index: number) {
    const nextChunk = chunks[index]
    if (!nextChunk) {
      return
    }

    controllerRef.current?.start(nextChunk, {
      lang: language,
      voiceURI: voiceURI || undefined,
      rate,
      pitch,
    })
  }

  function startSession() {
    if (!chunks.length) {
      setError('Please provide text before starting dictation.')
      return
    }

    if (transitionTimerRef.current !== null) {
      window.clearTimeout(transitionTimerRef.current)
      transitionTimerRef.current = null
    }

    setError(null)
    pauseHoldRef.current = false
    setSessionActive(true)
    setCurrentChunkIndex(0)
    speakChunk(0)
  }

  function handlePlay() {
    startSession()
  }

  function handlePause() {
    if (transitionTimerRef.current !== null) {
      window.clearTimeout(transitionTimerRef.current)
      transitionTimerRef.current = null
    }
    pauseHoldRef.current = true
    controllerRef.current?.pause()
  }

  function handleResume() {
    pauseHoldRef.current = false

    if (status === 'completed' && currentChunkIndex >= 0) {
      speakChunk(currentChunkIndex)
      return
    }

    controllerRef.current?.resume()
  }

  function handleReset() {
    if (transitionTimerRef.current !== null) {
      window.clearTimeout(transitionTimerRef.current)
      transitionTimerRef.current = null
    }
    pauseHoldRef.current = false
    setSessionActive(false)
    setCurrentChunkIndex(-1)
    setTypedText('')
    setError(null)
    controllerRef.current?.stop()
  }

  function handleTypingKeyDown(event: KeyboardEvent<HTMLTextAreaElement>) {
    if (modeId !== 'dictation') {
      return
    }

    const isTypingKey =
      event.key.length === 1 || event.key === 'Backspace' || event.key === ' '

    if (event.key === 'Enter' && !sessionActive) {
      event.preventDefault()
      startSession()
      return
    }

    if (isTypingKey && !sessionActive) {
      startSession()
    }
  }

  const isSpeaking = status === 'speaking'
  const isPaused = status === 'paused'
  const canStart = text.trim().length > 0 && !sessionActive
  const languages = [...new Set(voices.map((voice) => voice.lang))].sort()
  const voicesForLanguage = voices.filter((voice) => voice.lang === language)
  const currentChunk = currentChunkIndex >= 0 ? chunks[currentChunkIndex] : null
  const activeMode = trainingModes.find((mode) => mode.id === modeId)

  return (
    <main className="shell">
      <header className="header">
        <p className="eyebrow">Core Feature 01</p>
        <h1>Dictation Playback</h1>
        <p className="lede">{activeMode?.description}</p>
      </header>

      <section className="panel">
        <div className="mode-row">
          {trainingModes.map((mode) => (
            <button key={mode.id} type="button" disabled={!mode.available || mode.id !== modeId}>
              {mode.label}
            </button>
          ))}
        </div>

        <label htmlFor="dictation-text" className="label">
          Source text
        </label>
        <textarea
          id="dictation-text"
          className="text-input"
          value={text}
          onChange={(event) => setText(event.target.value)}
          placeholder="Paste your training text here..."
          spellCheck={false}
        />

        <div className="chunk-summary">
          <strong>Chunks:</strong> <span>{chunks.length}</span>
          {currentChunk ? (
            <>
              <strong>Current:</strong> <span>{currentChunk}</span>
            </>
          ) : null}
        </div>

        <div className="controls">
          <button type="button" onClick={handlePlay} disabled={!canStart}>
            Start
          </button>
          <button type="button" onClick={handlePause} disabled={!isSpeaking}>
            Pause
          </button>
          <button type="button" onClick={handleResume} disabled={!isPaused}>
            Resume
          </button>
          <button type="button" onClick={handleReset}>
            Reset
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

        <label htmlFor="typed-text" className="label">
          Typing area
        </label>
        <textarea
          id="typed-text"
          className="text-input typing-area"
          value={typedText}
          onChange={(event) => setTypedText(event.target.value)}
          onKeyDown={handleTypingKeyDown}
          placeholder="Press Enter or start typing to begin dictation..."
          spellCheck={false}
        />

        <div className="status-row">
          <strong>Status:</strong> <span>{status}</span>
          <strong>Session:</strong> <span>{sessionActive ? 'active' : 'idle'}</span>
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
