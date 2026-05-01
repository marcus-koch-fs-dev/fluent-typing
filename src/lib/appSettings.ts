export const PLAYBACK_MODES = ['chunk-gated', 'continuous'] as const;

export type PlaybackMode = (typeof PLAYBACK_MODES)[number];

export const TEXTAREA_FONT_OPTIONS = [
  { value: 'ibm-plex-sans', label: 'IBM Plex Sans' },
  { value: 'georgia', label: 'Georgia' },
  { value: 'jetbrains-mono', label: 'JetBrains Mono' },
  { value: 'atkinson-hyperlegible', label: 'Atkinson Hyperlegible' },
] as const;

export type TextareaFontFamily = (typeof TEXTAREA_FONT_OPTIONS)[number]['value'];

export type TextAppearanceSettings = {
  sourceFontFamily: TextareaFontFamily;
  sourceFontSize: number;
  typingFontFamily: TextareaFontFamily;
  typingFontSize: number;
};

export type AppSettings = {
  playbackMode: PlaybackMode;
} & TextAppearanceSettings;

export const APP_SETTINGS_STORAGE_KEY = 'fluent-typing.app-settings';
export const FONT_SIZE_MIN = 0.85;
export const FONT_SIZE_MAX = 1.55;
export const FONT_SIZE_STEP = 0.05;

export const DEFAULT_APP_SETTINGS: AppSettings = {
  playbackMode: 'chunk-gated',
  sourceFontFamily: 'ibm-plex-sans',
  sourceFontSize: 1,
  typingFontFamily: 'ibm-plex-sans',
  typingFontSize: 1.05,
};

const FONT_STACKS: Record<TextareaFontFamily, string> = {
  'atkinson-hyperlegible': '"Atkinson Hyperlegible", "Arial", sans-serif',
  georgia: '"Georgia", serif',
  'ibm-plex-sans': '"IBM Plex Sans", "Segoe UI", sans-serif',
  'jetbrains-mono': '"JetBrains Mono", "SFMono-Regular", monospace',
};

export function getTextareaFontStack(fontFamily: TextareaFontFamily) {
  return FONT_STACKS[fontFamily];
}
