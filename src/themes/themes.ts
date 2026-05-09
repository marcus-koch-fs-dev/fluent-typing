import themePresetsJson from '@/themes/colors.json';

export const DEFAULT_THEME_IDS = ['dark', 'light', 'retro', 'pale-night'] as const;
export const CUSTOM_THEME_IDS = ['custom-1', 'custom-2', 'custom-3'] as const;
export const THEME_STORAGE_KEY = 'fluent-typing.theme';
export const THEME_COLOR_GROUPS = {
  background: ['primary', 'secondary', 'active', 'passive'],
  text: ['normal', 'active', 'passive'],
  feedback: ['correct', 'wrong', 'info'],
  ui: ['icon', 'border', 'glow'],
} as const;

export type DefaultThemeId = (typeof DEFAULT_THEME_IDS)[number];
export type CustomThemeId = (typeof CUSTOM_THEME_IDS)[number];
export type ThemeId = DefaultThemeId | CustomThemeId;
export type ThemeColorGroup = keyof typeof THEME_COLOR_GROUPS;
export type ThemeColorKey<TGroup extends ThemeColorGroup> =
  (typeof THEME_COLOR_GROUPS)[TGroup][number];
export interface ThemeBackground {
  primary: string;
  secondary: string;
  active: string;
  passive: string;
}

export interface ThemeText {
  normal: string;
  active: string;
  passive: string;
}

export interface ThemeFeedback {
  correct: string;
  wrong: string;
  info: string;
}

export interface ThemeUi {
  icon: string;
  border: string;
  glow: string;
}

export interface ThemeScheme {
  label: string;
  background: ThemeBackground;
  text: ThemeText;
  feedback: ThemeFeedback;
  ui: ThemeUi;
}

export type DefaultThemes = Record<DefaultThemeId, ThemeScheme>;
export type CustomThemes = Partial<Record<CustomThemeId, ThemeScheme>>;
export type Themes = DefaultThemes & CustomThemes;
export type StoredThemeState = {
  currentThemeId: ThemeId;
  customThemes: CustomThemes;
};

export const THEME_PRESETS = themePresetsJson as DefaultThemes;

export type ThemePreset = ThemeScheme;
export type ThemePresets = Themes;
export const THEME_DEFAULT = THEME_PRESETS;

export function isCustomThemeId(themeId: ThemeId): themeId is CustomThemeId {
  return CUSTOM_THEME_IDS.includes(themeId as CustomThemeId);
}

export function getCustomThemeLabel(themeId: CustomThemeId) {
  return themeId.replace('-', ' ').replace(/^c/, 'C');
}
