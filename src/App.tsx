import { ChunkSummary } from './features/dictation/components/ChunkSummary'
import { ModeSelector } from './features/dictation/components/ModeSelector'
import { PlaybackControls } from './features/dictation/components/PlaybackControls'
import { SessionResultSummary } from './features/dictation/components/SessionResultSummary'
import { SessionStatus } from './features/dictation/components/SessionStatus'
import { TextAreas } from './features/dictation/components/TextAreas'
import { createSessionResult } from './features/dictation/evaluation/evaluateSession'
import { VoiceSettings } from './features/dictation/components/VoiceSettings'
import { useInputCapture } from './features/dictation/hooks/useInputCapture'
import { useDictationSpeech } from './features/dictation/hooks/useDictationSpeech'
import { useDictationSession } from './features/dictation/hooks/useDictationSession'
import { trainingModes } from './features/dictation/modes'
import type { SessionResult } from './features/dictation/evaluation/sessionResult'
import { useRef } from 'react'
import { useLocalStorageJsonState } from './shared/hooks/useLocalStorageJsonState'
import { useLocalStorageState } from './shared/hooks/useLocalStorageState'
import './App.css'

const DEFAULT_TEXT =
  'The clearest ideas arrive when your hands can keep up with your hearing.'
const LOCAL_STORAGE_KEY = 'fluent-typing.current-text'
const LOCAL_STORAGE_TYPING_KEY = 'fluent-typing.current-typing'
const LOCAL_STORAGE_RESULTS_KEY = 'fluent-typing.session-results'

function App() {
  const modeId = 'dictation'
  const activeMode = trainingModes.find((mode) => mode.id === modeId)
  const [text, setText] = useLocalStorageState(LOCAL_STORAGE_KEY, DEFAULT_TEXT)
  const [typedText, setTypedText] = useLocalStorageState(LOCAL_STORAGE_TYPING_KEY, '')
  const [sessionResults, setSessionResults] = useLocalStorageJsonState<SessionResult[]>(
    LOCAL_STORAGE_RESULTS_KEY,
    [],
  )
  const sessionStartedAtRef = useRef<number | null>(null)
  const inputCapture = useInputCapture({
    value: typedText,
    onValueChange: setTypedText,
  })
  const speech = useDictationSpeech()
  const session = useDictationSession({
    text,
    typedText,
    status: speech.status,
    speak: speech.speak,
    pause: speech.pause,
    resume: speech.resume,
    stop: speech.stop,
    clearSpeechError: speech.clearError,
    resetTypedText: () => {
      inputCapture.resetCapture()
      setTypedText('')
    },
    onSessionStart: () => {
      sessionStartedAtRef.current = Date.now()
    },
    onSessionComplete: () => {
      const startedAt = sessionStartedAtRef.current ?? Date.now()
      const completedAt = Date.now()
      const result = createSessionResult({
        sourceText: text,
        typedText,
        startedAt,
        completedAt,
        capturedEvents: inputCapture.getCapturedEvents(),
      })

      setSessionResults((currentResults) => [result, ...currentResults].slice(0, 25))
    },
  })
  const error = session.error ?? speech.error
  const latestResult = sessionResults[0] ?? null

  return (
    <main className="shell">
      <header className="header">
        <p className="eyebrow">Core Feature 01</p>
        <h1>Dictation Playback</h1>
        <p className="lede">{activeMode?.description}</p>
      </header>

      <section className="panel">
        <ModeSelector modes={trainingModes} activeModeId={modeId} />
        <TextAreas
          text={text}
          onTextChange={setText}
          typedText={typedText}
          onTypedTextChange={inputCapture.handleChange}
          onTypingKeyDown={(event) => {
            inputCapture.handleKeyDown(event)
            session.handleTypingKeyDown(event)
          }}
          onTypingBeforeInput={inputCapture.handleBeforeInput}
          onTypingInput={inputCapture.handleInput}
          onTypingKeyUp={inputCapture.handleKeyUp}
          sessionActive={session.sessionLocked}
        />
        <ChunkSummary
          chunkCount={session.chunks.length}
          currentChunk={session.currentChunk}
          awaitingChunkInput={session.awaitingChunkInput}
        />
        <SessionResultSummary result={latestResult} historyCount={sessionResults.length} />
        <PlaybackControls
          onReset={session.resetSession}
        />
        <VoiceSettings
          languages={speech.languages}
          language={speech.language}
          onLanguageChange={speech.setLanguage}
          voiceURI={speech.voiceURI}
          onVoiceChange={speech.setVoiceURI}
          voices={speech.voices}
          voicesForLanguage={speech.voicesForLanguage}
          rate={speech.rate}
          onRateChange={speech.setRate}
          pitch={speech.pitch}
          onPitchChange={speech.setPitch}
        />
        <SessionStatus
          status={speech.status}
          sessionActive={session.sessionActive}
          awaitingChunkInput={session.awaitingChunkInput}
          inputEventCount={inputCapture.eventCount}
          keydownCount={inputCapture.keydownCount}
          error={error}
        />
      </section>
    </main>
  )
}

export default App
