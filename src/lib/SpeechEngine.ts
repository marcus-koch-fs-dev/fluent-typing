export type SpeechStatus = 'idle' | 'speaking' | 'paused' | 'completed' | 'error';

export type SpeechVoice = {
  name: string;
  lang: string;
  voiceURI: string;
  default: boolean;
};

export type SpeechOptions = {
  lang?: string;
  voiceURI?: string;
  rate?: number;
  pitch?: number;
};

export type SpeechRequest = {
  text: string;
  options?: SpeechOptions;
  onStart?: () => void;
  onEnd?: () => void;
  onError?: (message: string) => void;
};

export interface SpeechEngine {
  readonly supported: boolean;
  listVoices(): SpeechVoice[];
  onVoicesChanged(listener: () => void): () => void;
  speak(request: SpeechRequest): void;
  pause(): void;
  resume(): void;
  stop(): void;
  dispose(): void;
}
