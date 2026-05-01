export const DEFAULT_THEME_IDS = ['dark', 'light', 'retro', 'pale-night'] as const;
export const CUSTOM_THEME_IDS = ['custom-1', 'custom-2', 'custom-3'] as const;
export const THEME_STORAGE_KEY = 'fluent-typing.theme';
export const THEME_COLOR_GROUPS = {
  background: ['primary', 'secondary', 'active', 'passive'],
  text: ['normal', 'active', 'passive'],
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

export interface ThemeScheme {
  label: string;
  background: ThemeBackground;
  text: ThemeText;
}

export type DefaultThemes = Record<DefaultThemeId, ThemeScheme>;
export type CustomThemes = Partial<Record<CustomThemeId, ThemeScheme>>;
export type Themes = DefaultThemes & CustomThemes;
export type StoredThemeState = {
  currentThemeId: ThemeId;
  customThemes: CustomThemes;
};

export const THEME_PRESETS = {
  dark: {
    label: 'Dark',
    background: {
      active: '#494746ff',
      passive: '#3f3b38ff',
      primary: '#080706',
      secondary: '#4e4a47ff',
    },
    text: {
      active: '#fad921ff',
      passive: '#cfa328ff',
      normal: '#dfbf32ff',
    },
  },
  light: {
    label: 'Light',
    background: {
      active: '#f8fbff',
      passive: '#edf3fb',
      primary: '#f3f7fd',
      secondary: '#fbfdff',
    },
    text: {
      active: '#3f74d8',
      passive: '#6f8fbe',
      normal: '#2957ab',
    },
  },
  retro: {
    label: 'Retro',
    background: {
      active: '#ff6fcf',
      passive: '#5b204f',
      primary: '#1d0f24',
      secondary: '#2c1638',
    },
    text: {
      active: '#ffd36f',
      passive: '#ff92d0',
      normal: '#ff4fb3',
    },
  },
  'pale-night': {
    label: 'Pale Night',
    background: {
      active: '#474b78',
      passive: '#303556',
      primary: '#1b1e33',
      secondary: '#252947',
    },
    text: {
      active: '#c9d7ff',
      passive: '#b39ddb',
      normal: '#a6b6ff',
    },
  },
} satisfies DefaultThemes;

export type ThemePreset = ThemeScheme;
export type ThemePresets = Themes;
export const THEME_DEFAULT = THEME_PRESETS;

export function isCustomThemeId(themeId: ThemeId): themeId is CustomThemeId {
  return CUSTOM_THEME_IDS.includes(themeId as CustomThemeId);
}

export function getCustomThemeLabel(themeId: CustomThemeId) {
  return themeId.replace('-', ' ').replace(/^c/, 'C');
}
