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

export const THEME_PRESETS = {
  dark: {
    label: 'Dark',
    background: {
      active: '#30343aff',
      passive: '#292d35ff',
      primary: '#1c1e25ff',
      secondary: '#20252eff',
    },
    text: {
      active: '#e4c874ff',
      passive: '#a8905cff',
      normal: '#ceb061ff',
    },
    feedback: {
      correct: '#d6bb67ff',
      wrong: '#cf7878ff',
      info: '#8fcfe4ff',
    },
    ui: {
      icon: '#9a8454ff',
      border: '#4a4f5aff',
      glow: '#3c587eff',
    },
  },
  light: {
    label: 'Light',
    background: {
      active: '#f2f4f6ff',
      passive: '#dedfddff',
      primary: '#fbfcfdff',
      secondary: '#ffffffff',
    },
    text: {
      active: '#222325ff',
      passive: '#85817cff',
      normal: '#4e4a46ff',
    },
    feedback: {
      correct: '#3f403fff',
      wrong: '#bb6e78ff',
      info: '#9a9fa8ff',
    },
    ui: {
      icon: '#77726cff',
      border: '#c6c3beff',
      glow: '#a7a6a6ff',
    },
  },
  retro: {
    label: 'Retro',
    background: {
      active: '#3e214bff',
      passive: '#2a1434ff',
      primary: '#140a1dff',
      secondary: '#24112fff',
    },
    text: {
      active: '#ffe36dff',
      passive: '#cf8bc7ff',
      normal: '#ff7bc8ff',
    },
    feedback: {
      correct: '#ffe36dff',
      wrong: '#ff7f96ff',
      info: '#73dcffff',
    },
    ui: {
      icon: '#5fb8d8ff',
      border: '#79438cff',
      glow: '#73dcffff',
    },
  },
  'pale-night': {
    label: 'Pale Night',
    background: {
      active: '#434a6eff',
      passive: '#2b3150ff',
      primary: '#181c2fff',
      secondary: '#232844ff',
    },
    text: {
      active: '#d3ddffff',
      passive: '#a5abd0ff',
      normal: '#b8c5f0ff',
    },
    feedback: {
      correct: '#cdd8fbff',
      wrong: '#d88a99ff',
      info: '#96dfffff',
    },
    ui: {
      icon: '#8d9ac8ff',
      border: '#58628fff',
      glow: '#6293a8ff',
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
