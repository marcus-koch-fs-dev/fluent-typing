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
import { useEffect, useRef } from 'react'
import { useLocalStorageJsonState } from './shared/hooks/useLocalStorageJsonState'
import { useLocalStorageState } from './shared/hooks/useLocalStorageState'
import './App.css'

const DEFAULT_TEXT =
  'The clearest ideas arrive when your hands can keep up with your hearing.'
const LOCAL_STORAGE_KEY = 'fluent-typing.current-text'
const LOCAL_STORAGE_TYPING_KEY = 'fluent-typing.current-typing'
const LOCAL_STORAGE_RESULTS_KEY = 'fluent-typing.session-results'
const LOCAL_STORAGE_THEME_KEY = 'fluent-typing.theme'
const LOCAL_STORAGE_SOURCE_VISIBILITY_KEY = 'fluent-typing.show-source-text'
const THEMES = [
  'light',
  'dark',
  'cupcake',
  'bumblebee',
  'emerald',
  'corporate',
  'synthwave',
  'retro',
  'cyberpunk',
  'valentine',
  'halloween',
  'garden',
  'forest',
  'aqua',
  'lofi',
  'pastel',
  'fantasy',
  'wireframe',
  'black',
  'luxury',
  'dracula',
  'cmyk',
  'autumn',
  'business',
  'acid',
  'lemonade',
  'night',
  'coffee',
  'winter',
  'dim',
  'nord',
  'sunset',
  'caramellatte',
  'abyss',
  'silk',
] as const

function App() {
  const modeId = 'dictation'
  const activeMode = trainingModes.find((mode) => mode.id === modeId)
  const [text, setText] = useLocalStorageState(LOCAL_STORAGE_KEY, DEFAULT_TEXT)
  const [typedText, setTypedText] = useLocalStorageState(LOCAL_STORAGE_TYPING_KEY, '')
  const [theme, setTheme] = useLocalStorageState(LOCAL_STORAGE_THEME_KEY, THEMES[0])
  const [showSourceText, setShowSourceText] = useLocalStorageState(
    LOCAL_STORAGE_SOURCE_VISIBILITY_KEY,
    'true',
  )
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

  function applyTheme(nextTheme: string) {
    document.documentElement.setAttribute('data-theme', nextTheme)
    document.body.setAttribute('data-theme', nextTheme)
    setTheme(nextTheme)
  }

  const sourceTextVisible = showSourceText === 'true'

  useEffect(() => {
    applyTheme(theme)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [theme])

  return (
    <div className="app-shell bg-base-200 text-base-content transition-colors duration-300">
      <main className="app-frame">
        <div className="app-navbar navbar glass-panel rounded-box border border-base-300 shadow-xl">
          <div className="flex-1">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.24em] text-base-content/60">
                Typing Trainer
              </p>
              <h1 className="text-2xl font-black tracking-tight sm:text-3xl">
                Fluent Typing
              </h1>
            </div>
          </div>

          <div className="flex flex-none flex-wrap items-center justify-end gap-2">
            <ModeSelector modes={trainingModes} activeModeId={modeId} />
            <PlaybackControls onReset={session.resetSession} />
            <button
              type="button"
              className={`btn btn-sm ${sourceTextVisible ? 'btn-ghost' : 'btn-primary'}`}
              onClick={() => setShowSourceText(sourceTextVisible ? 'false' : 'true')}
            >
              {sourceTextVisible ? 'Hide source' : 'Show source'}
            </button>
            <select
              className="select select-bordered select-sm w-40"
              value={theme}
              onChange={(event) => applyTheme(event.target.value)}
            >
              {THEMES.map((entry) => (
                <option key={entry} value={entry}>
                  {entry}
                </option>
              ))}
            </select>
          </div>
        </div>

        <section className="space-y-4">
          <header className="glass-panel rounded-[1.75rem] border border-base-300 px-6 py-6 shadow-xl">
            <div className="max-w-3xl space-y-3">
              <div className="badge badge-primary badge-outline">Dictation mode</div>
              <p className="text-base leading-7 text-base-content/75 sm:text-lg">
                {activeMode?.description}
              </p>
            </div>
          </header>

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
            showSourceText={sourceTextVisible}
            sessionActive={session.sessionLocked}
          />

          <div className="compact-grid">
            <ChunkSummary
              chunkCount={session.chunks.length}
              currentChunk={session.currentChunk}
              awaitingChunkInput={session.awaitingChunkInput}
            />
            <SessionResultSummary result={latestResult} historyCount={sessionResults.length} />
          </div>

          <div className="glass-panel rounded-[1.5rem] border border-base-300 p-4 shadow-xl">
            <div className="mb-4">
              <p className="panel-title">Session Status</p>
            </div>
            <SessionStatus
              status={speech.status}
              sessionActive={session.sessionActive}
              awaitingChunkInput={session.awaitingChunkInput}
              error={error}
            />
          </div>

          <details className="glass-panel collapse-arrow collapse rounded-[1.5rem] border border-base-300 shadow-xl">
            <summary className="collapse-title text-lg font-semibold">
              Voice setup
            </summary>
            <div className="collapse-content pt-0">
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
          </details>
        </section>
      </main>
    </div>
  )
}

export default App
