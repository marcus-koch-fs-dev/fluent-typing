import { useEffect, useRef, useState, type KeyboardEvent } from 'react'
import {
  createDictationController,
  type DictationController,
} from '../createDictationController'
import { createWebSpeechEngine } from '../speech/createWebSpeechEngine'
import type { SpeechStatus, SpeechVoice } from '../speech/SpeechEngine'
import { splitIntoChunks } from '../splitIntoChunks'

const DEFAULT_TEXT =
  'The clearest ideas arrive when your hands can keep up with your hearing.'
const LOCAL_STORAGE_KEY = 'fluent-typing.current-text'
const LOCAL_STORAGE_TYPING_KEY = 'fluent-typing.current-typing'
const CHUNK_DELAY_MS = 400

export function useDictationSession() {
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

  function pauseSession() {
    if (transitionTimerRef.current !== null) {
      window.clearTimeout(transitionTimerRef.current)
      transitionTimerRef.current = null
    }
    pauseHoldRef.current = true
    controllerRef.current?.pause()
  }

  function resumeSession() {
    pauseHoldRef.current = false

    if (status === 'completed' && currentChunkIndex >= 0) {
      speakChunk(currentChunkIndex)
      return
    }

    controllerRef.current?.resume()
  }

  function resetSession() {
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

  return {
    text,
    setText,
    typedText,
    setTypedText,
    status,
    error,
    languages,
    language,
    setLanguage,
    voiceURI,
    setVoiceURI,
    voices,
    voicesForLanguage,
    rate,
    setRate,
    pitch,
    setPitch,
    chunks,
    currentChunk,
    sessionActive,
    isSpeaking,
    isPaused,
    canStart,
    startSession,
    pauseSession,
    resumeSession,
    resetSession,
    handleTypingKeyDown,
  }
}
