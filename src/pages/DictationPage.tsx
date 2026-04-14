import { useRef } from 'react'
import { PlaybackControls } from '@components/PlaybackControls'
import { SettingsBackdrop } from '@components/SettingsBackdrop'
import { TextAreas } from '@components/TextAreas'
import { useAppSettings } from '@providers/AppSettingsContext'
import { useDictationSession } from '@hooks/useDictationSession'
import { useDictationSpeech } from '@hooks/useDictationSpeech'
import { useInputCapture } from '@hooks/useInputCapture'
import { useLocalStorageJsonState } from '@hooks/useLocalStorageJsonState'
import { useLocalStorageState } from '@hooks/useLocalStorageState'
import { useSessionHotkeys } from '@hooks/useSessionHotkeys'
import { useTheme } from '@hooks/useTheme'
import { createSessionResult } from '@lib/evaluateSession'
import type { SessionResult } from '@lib/sessionResult'

const DEFAULT_TEXT =
  'The clearest ideas arrive when your hands can keep up with your hearing.'
const LOCAL_STORAGE_KEY = 'fluent-typing.current-text'
const LOCAL_STORAGE_TYPING_KEY = 'fluent-typing.current-typing'
const LOCAL_STORAGE_RESULTS_KEY = 'fluent-typing.session-results'
const LOCAL_STORAGE_SOURCE_VISIBILITY_KEY = 'fluent-typing.show-source-text'

export function DictationPage() {
  const [text, setText] = useLocalStorageState(LOCAL_STORAGE_KEY, DEFAULT_TEXT)
  const [typedText, setTypedText] = useLocalStorageState(LOCAL_STORAGE_TYPING_KEY, '')
  const { theme, themes, activeScheme, setTheme, updateActiveTheme, saveCustomTheme } = useTheme()
  const { openSettings, settings } = useAppSettings()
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
    playbackMode: settings.playbackMode,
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
  useSessionHotkeys({
    sessionActive: session.sessionActive,
    onRepeatChunk: session.repeatCurrentChunk,
  })
  const error = session.error ?? speech.error
  const latestResult = sessionResults[0] ?? null

  const sourceTextVisible = showSourceText === 'true'
  const flowLabel = session.awaitingChunkInput
    ? 'Waiting for match'
    : session.sessionActive
      ? 'In progress'
      : 'Ready'

  return (
    <div className="app-shell text-base-content transition-colors duration-300">
      <main className="app-frame">
        <div className="app-toolbar">
          <div className="app-toolbar__identity">
            <div>
              <p className="panel-title">
                Typing Trainer
              </p>
              <h1 className="app-title">
                Fluent Typing
              </h1>
            </div>
          </div>

          <div className="app-toolbar__actions">
            <PlaybackControls onReset={session.resetSession} />
            <button
              type="button"
              className="utility-button"
              onClick={() => setShowSourceText(sourceTextVisible ? 'false' : 'true')}
            >
              {sourceTextVisible ? 'Hide text' : 'Show text'}
            </button>
            <button
              type="button"
              className="utility-button utility-button-icon"
              onClick={openSettings}
              aria-label="Open settings"
            >
              <svg
                aria-hidden="true"
                viewBox="0 0 24 24"
                className="toolbar-icon"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.7"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <circle cx="12" cy="12" r="3.25" />
                <path d="M12 2.75v2.1" />
                <path d="M12 19.15v2.1" />
                <path d="m4.93 4.93 1.49 1.49" />
                <path d="m17.58 17.58 1.49 1.49" />
                <path d="M2.75 12h2.1" />
                <path d="M19.15 12h2.1" />
                <path d="m4.93 19.07 1.49-1.49" />
                <path d="m17.58 6.42 1.49-1.49" />
              </svg>
            </button>
          </div>
        </div>

        <section className="page-stack">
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
            onToggleSourceText={() => setShowSourceText(sourceTextVisible ? 'false' : 'true')}
            sessionActive={session.sessionLocked}
            textAppearance={{
              sourceFontFamily: settings.sourceFontFamily,
              sourceFontSize: settings.sourceFontSize,
              typingFontFamily: settings.typingFontFamily,
              typingFontSize: settings.typingFontSize,
            }}
            metrics={{
              wpm: latestResult?.metrics.wpm ?? null,
              errorCount: latestResult?.metrics.errorCount ?? null,
              flowLabel,
              currentChunk: session.currentChunk,
              error,
            }}
          />
        </section>
      </main>
      <SettingsBackdrop
        theme={theme}
        themes={themes}
        activeScheme={activeScheme}
        onThemeChange={setTheme}
        onThemeColorChange={updateActiveTheme}
        onSaveCustomTheme={saveCustomTheme}
        latestResult={latestResult}
        historyCount={sessionResults.length}
        speech={{
          languages: speech.languages,
          language: speech.language,
          onLanguageChange: speech.setLanguage,
          voiceURI: speech.voiceURI,
          onVoiceChange: speech.setVoiceURI,
          voices: speech.voices,
          voicesForLanguage: speech.voicesForLanguage,
          rate: speech.rate,
          onRateChange: speech.setRate,
          pitch: speech.pitch,
          onPitchChange: speech.setPitch,
        }}
      />
    </div>
  )
}
