import type { SpeechVoice } from '../speech/SpeechEngine'

export function pickBestVoice(
  voices: SpeechVoice[],
  language: string,
  currentVoiceURI: string,
) {
  if (!voices.length) {
    return null
  }

  const currentVoice = voices.find((voice) => voice.voiceURI === currentVoiceURI)
  if (currentVoice?.lang === language) {
    return currentVoice
  }

  return (
    voices.find((voice) => voice.lang === language) ??
    voices.find((voice) => voice.lang.startsWith(language.split('-')[0])) ??
    voices.find((voice) => voice.default) ??
    voices[0]
  )
}
