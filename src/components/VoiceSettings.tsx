import type { SpeechVoice } from '@lib/SpeechEngine'

type VoiceSettingsProps = {
  languages: string[]
  language: string
  onLanguageChange: (value: string) => void
  voiceURI: string
  onVoiceChange: (value: string) => void
  voices: SpeechVoice[]
  voicesForLanguage: SpeechVoice[]
  rate: number
  onRateChange: (value: number) => void
  pitch: number
  onPitchChange: (value: number) => void
}

export function VoiceSettings({
  languages,
  language,
  onLanguageChange,
  voiceURI,
  onVoiceChange,
  voices,
  voicesForLanguage,
  rate,
  onRateChange,
  pitch,
  onPitchChange,
}: VoiceSettingsProps) {
  return (
    <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
      <label className="form-control gap-2">
        <span className="label-text mb-2 font-semibold">Language</span>
        <select
          className="select select-bordered w-full"
          value={language}
          onChange={(event) => onLanguageChange(event.target.value)}
        >
          {!languages.length ? <option value={language}>{language}</option> : null}
          {languages.map((entry) => (
            <option key={entry} value={entry}>
              {entry}
            </option>
          ))}
        </select>
      </label>

      <label className="form-control gap-2">
        <span className="label-text mb-2 font-semibold">Voice</span>
        <select
          className="select select-bordered w-full"
          value={voiceURI}
          onChange={(event) => onVoiceChange(event.target.value)}
        >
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

      <label className="form-control gap-2">
        <span className="label-text mb-2 font-semibold">Rate: {rate.toFixed(2)}</span>
        <input
          className="range range-primary"
          type="range"
          min="0.7"
          max="1.15"
          step="0.01"
          value={rate}
          onChange={(event) => onRateChange(Number(event.target.value))}
        />
      </label>

      <label className="form-control gap-2">
        <span className="label-text mb-2 font-semibold">Pitch: {pitch.toFixed(2)}</span>
        <input
          className="range range-secondary"
          type="range"
          min="0.8"
          max="1.2"
          step="0.01"
          value={pitch}
          onChange={(event) => onPitchChange(Number(event.target.value))}
        />
      </label>
    </div>
  )
}
