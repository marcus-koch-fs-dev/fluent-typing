import { ChunkSummary } from './features/dictation/components/ChunkSummary'
import { ModeSelector } from './features/dictation/components/ModeSelector'
import { PlaybackControls } from './features/dictation/components/PlaybackControls'
import { SessionStatus } from './features/dictation/components/SessionStatus'
import { TextAreas } from './features/dictation/components/TextAreas'
import { VoiceSettings } from './features/dictation/components/VoiceSettings'
import { useDictationSession } from './features/dictation/hooks/useDictationSession'
import { trainingModes } from './features/dictation/modes'
import './App.css'

function App() {
  const modeId = 'dictation'
  const activeMode = trainingModes.find((mode) => mode.id === modeId)
  const session = useDictationSession()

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
          text={session.text}
          onTextChange={session.setText}
          typedText={session.typedText}
          onTypedTextChange={session.setTypedText}
          onTypingKeyDown={session.handleTypingKeyDown}
        />
        <ChunkSummary chunkCount={session.chunks.length} currentChunk={session.currentChunk} />
        <PlaybackControls
          canStart={session.canStart}
          isSpeaking={session.isSpeaking}
          isPaused={session.isPaused}
          onStart={session.startSession}
          onPause={session.pauseSession}
          onResume={session.resumeSession}
          onReset={session.resetSession}
        />
        <VoiceSettings
          languages={session.languages}
          language={session.language}
          onLanguageChange={session.setLanguage}
          voiceURI={session.voiceURI}
          onVoiceChange={session.setVoiceURI}
          voices={session.voices}
          voicesForLanguage={session.voicesForLanguage}
          rate={session.rate}
          onRateChange={session.setRate}
          pitch={session.pitch}
          onPitchChange={session.setPitch}
        />
        <SessionStatus
          status={session.status}
          sessionActive={session.sessionActive}
          error={session.error}
        />
      </section>
    </main>
  )
}

export default App
