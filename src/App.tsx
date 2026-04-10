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
const LOCAL_STORAGE_THEME_KEY = 'fluent-typing.theme'
const THEMES = ['nord', 'business', 'emerald'] as const

function App() {
  const modeId = 'dictation'
  const activeMode = trainingModes.find((mode) => mode.id === modeId)
  const [text, setText] = useLocalStorageState(LOCAL_STORAGE_KEY, DEFAULT_TEXT)
  const [typedText, setTypedText] = useLocalStorageState(LOCAL_STORAGE_TYPING_KEY, '')
  const [theme, setTheme] = useLocalStorageState(LOCAL_STORAGE_THEME_KEY, THEMES[0])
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
    <div className="app-shell" data-theme={theme}>
      <main className="app-frame">
        <section className="hero-grid">
          <div className="glass-panel hero rounded-[2rem] border border-base-300 shadow-2xl">
            <div className="hero-content w-full flex-col items-stretch gap-8 p-6 lg:p-10">
              <div className="flex flex-col gap-6 lg:flex-row lg:items-start lg:justify-between">
                <div className="max-w-2xl space-y-4">
                  <div className="badge badge-primary badge-outline badge-lg">
                    Core Feature 01
                  </div>
                  <div className="space-y-3">
                    <h1 className="text-4xl font-black tracking-tight sm:text-5xl">
                      Dictation Playback
                    </h1>
                    <p className="max-w-xl text-base leading-7 text-base-content/75 sm:text-lg">
                      {activeMode?.description}
                    </p>
                  </div>
                </div>

                <div className="card w-full max-w-sm border border-base-300 bg-base-100/80 shadow-xl">
                  <div className="card-body gap-4">
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-[0.24em] text-base-content/60">
                        Interface Theme
                      </p>
                      <h2 className="card-title text-xl">Look and feel</h2>
                    </div>
                    <select
                      className="select select-bordered w-full"
                      value={theme}
                      onChange={(event) => setTheme(event.target.value)}
                    >
                      {THEMES.map((entry) => (
                        <option key={entry} value={entry}>
                          {entry}
                        </option>
                      ))}
                    </select>
                    <ModeSelector modes={trainingModes} activeModeId={modeId} />
                  </div>
                </div>
              </div>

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
            </div>
          </div>

          <div className="grid gap-6 xl:grid-cols-[minmax(0,1.3fr)_minmax(320px,0.8fr)]">
            <div className="space-y-6">
              <ChunkSummary
                chunkCount={session.chunks.length}
                currentChunk={session.currentChunk}
                awaitingChunkInput={session.awaitingChunkInput}
              />
              <SessionResultSummary result={latestResult} historyCount={sessionResults.length} />
              <div className="glass-panel card border border-base-300 shadow-xl">
                <div className="card-body gap-4">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-[0.24em] text-base-content/60">
                        Voice Setup
                      </p>
                      <h2 className="card-title text-2xl">Speech controls</h2>
                    </div>
                    <PlaybackControls onReset={session.resetSession} />
                  </div>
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
                </div>
              </div>
            </div>

            <aside className="glass-panel card border border-base-300 shadow-xl">
              <div className="card-body">
                <div className="mb-4">
                  <p className="text-xs font-semibold uppercase tracking-[0.24em] text-base-content/60">
                    Live Session
                  </p>
                  <h2 className="card-title text-2xl">Run status</h2>
                </div>
                <SessionStatus
                  status={speech.status}
                  sessionActive={session.sessionActive}
                  awaitingChunkInput={session.awaitingChunkInput}
                  inputEventCount={inputCapture.eventCount}
                  keydownCount={inputCapture.keydownCount}
                  error={error}
                />
              </div>
            </aside>
          </div>
        </section>
      </main>
    </div>
  )
}

export default App
