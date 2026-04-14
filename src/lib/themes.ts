export const THEME_STORAGE_KEY = 'fluent-typing.theme'

export const CUSTOM_THEME_SLOT_IDS = ['custom-1', 'custom-2', 'custom-3'] as const
export const THEME_PRESET_IDS = ['dark', 'light', 'retro', 'pale-night'] as const

export type CustomThemeSlotId = (typeof CUSTOM_THEME_SLOT_IDS)[number]
export type ThemePresetId = (typeof THEME_PRESET_IDS)[number]
export type ThemeSelectionId = ThemePresetId | CustomThemeSlotId | 'customized'

export type ThemeScheme = {
  background: string
  surface: string
  inputText: string
  uiText: string
  accent: string
}

export type ThemePreset = {
  id: ThemePresetId
  label: string
  scheme: ThemeScheme
}

export type ThemeOption = {
  id: ThemeSelectionId
  label: string
  disabled?: boolean
}

export type StoredThemeState = {
  selectedId: ThemeSelectionId
  activeScheme: ThemeScheme
  customSlots: Record<CustomThemeSlotId, ThemeScheme | null>
}

export const THEME_PRESETS: readonly ThemePreset[] = [
  {
    id: 'dark',
    label: 'Dark',
    scheme: {
      background: '#11151b',
      surface: '#1b2230',
      inputText: '#edf3fb',
      uiText: '#c9d4e4',
      accent: '#7fa9ff',
    },
  },
  {
    id: 'light',
    label: 'Light',
    scheme: {
      background: '#f4efe6',
      surface: '#fffaf2',
      inputText: '#1f2732',
      uiText: '#5c6676',
      accent: '#4f7cff',
    },
  },
  {
    id: 'retro',
    label: 'Retro',
    scheme: {
      background: '#e7d6b2',
      surface: '#f3e7c9',
      inputText: '#2e271b',
      uiText: '#6f5f46',
      accent: '#ba6b3a',
    },
  },
  {
    id: 'pale-night',
    label: 'Pale Night',
    scheme: {
      background: '#262b3d',
      surface: '#2f3550',
      inputText: '#d6deeb',
      uiText: '#a6accd',
      accent: '#82aaff',
    },
  },
] as const

export const DEFAULT_THEME_PRESET_ID: ThemePresetId = 'pale-night'

export const DEFAULT_THEME_STATE: StoredThemeState = {
  selectedId: DEFAULT_THEME_PRESET_ID,
  activeScheme: THEME_PRESETS.find((preset) => preset.id === DEFAULT_THEME_PRESET_ID)!.scheme,
  customSlots: {
    'custom-1': null,
    'custom-2': null,
    'custom-3': null,
  },
}

export function getThemePresetById(themeId: ThemePresetId) {
  return THEME_PRESETS.find((preset) => preset.id === themeId) ?? THEME_PRESETS[0]
}

export function getThemeOptionLabel(selectionId: ThemeSelectionId) {
  if (selectionId === 'customized') {
    return 'Customized'
  }

  const preset = THEME_PRESETS.find((entry) => entry.id === selectionId)
  if (preset) {
    return preset.label
  }

  return selectionId === 'custom-1'
    ? 'Custom 1'
    : selectionId === 'custom-2'
      ? 'Custom 2'
      : 'Custom 3'
}
