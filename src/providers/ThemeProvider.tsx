import { useEffect, useMemo, type PropsWithChildren } from 'react'
import { useLocalStorageJsonState } from '@hooks/useLocalStorageJsonState'
import {
  CUSTOM_THEME_SLOT_IDS,
  DEFAULT_THEME_STATE,
  THEME_PRESET_IDS,
  THEME_STORAGE_KEY,
  getThemeOptionLabel,
  getThemePresetById,
  type CustomThemeSlotId,
  type StoredThemeState,
  type ThemeScheme,
  type ThemeSelectionId,
} from '@lib/themes'
import { ThemeContext } from '@providers/ThemeContext'

function isThemeScheme(value: unknown): value is ThemeScheme {
  if (!value || typeof value !== 'object') {
    return false
  }

  const candidate = value as Record<string, unknown>
  return (
    typeof candidate.background === 'string' &&
    typeof candidate.surface === 'string' &&
    typeof candidate.inputText === 'string' &&
    typeof candidate.uiText === 'string' &&
    typeof candidate.accent === 'string'
  )
}

function normalizeThemeState(value: unknown): StoredThemeState {
  if (typeof value === 'string') {
    if (value === 'light' || value === 'dark' || value === 'retro') {
      const preset = getThemePresetById(value)
      return {
        ...DEFAULT_THEME_STATE,
        selectedId: preset.id,
        activeScheme: preset.scheme,
      }
    }

    return DEFAULT_THEME_STATE
  }

  if (!value || typeof value !== 'object') {
    return DEFAULT_THEME_STATE
  }

  const candidate = value as Partial<StoredThemeState>
  const selectedId =
    candidate.selectedId &&
    ['dark', 'light', 'retro', 'pale-night', 'customized', ...CUSTOM_THEME_SLOT_IDS].includes(
      candidate.selectedId,
    )
      ? candidate.selectedId
      : DEFAULT_THEME_STATE.selectedId

  const customSlots = {
    'custom-1': isThemeScheme(candidate.customSlots?.['custom-1']) ? candidate.customSlots['custom-1'] : null,
    'custom-2': isThemeScheme(candidate.customSlots?.['custom-2']) ? candidate.customSlots['custom-2'] : null,
    'custom-3': isThemeScheme(candidate.customSlots?.['custom-3']) ? candidate.customSlots['custom-3'] : null,
  }

  return {
    selectedId,
    activeScheme: isThemeScheme(candidate.activeScheme)
      ? candidate.activeScheme
      : DEFAULT_THEME_STATE.activeScheme,
    customSlots,
  }
}

function areThemeStatesEqual(left: StoredThemeState, right: StoredThemeState) {
  return JSON.stringify(left) === JSON.stringify(right)
}

function getHexChannel(hexColor: string, start: number) {
  return Number.parseInt(hexColor.slice(start, start + 2), 16)
}

function getRelativeLuminance(hexColor: string) {
  const red = getHexChannel(hexColor, 1) / 255
  const green = getHexChannel(hexColor, 3) / 255
  const blue = getHexChannel(hexColor, 5) / 255

  return 0.2126 * red + 0.7152 * green + 0.0722 * blue
}

function getInterfaceThemeName(selectedId: ThemeSelectionId, scheme: ThemeScheme) {
  if (selectedId === 'retro') {
    return 'retro'
  }

  return getRelativeLuminance(scheme.background) > 0.63 ? 'light' : 'dark'
}

function applyThemeScheme(selectedId: ThemeSelectionId, scheme: ThemeScheme) {
  const interfaceTheme = getInterfaceThemeName(selectedId, scheme)
  const rootStyle = document.documentElement.style

  document.documentElement.setAttribute('data-theme', interfaceTheme)
  document.body.setAttribute('data-theme', interfaceTheme)

  rootStyle.setProperty('--app-background', scheme.background)
  rootStyle.setProperty('--app-surface', scheme.surface)
  rootStyle.setProperty('--app-input-text', scheme.inputText)
  rootStyle.setProperty('--app-ui-text', scheme.uiText)
  rootStyle.setProperty('--app-accent', scheme.accent)
}

export function ThemeProvider({ children }: PropsWithChildren) {
  const [storedThemeState, setThemeState] = useLocalStorageJsonState<StoredThemeState | string>(
    THEME_STORAGE_KEY,
    DEFAULT_THEME_STATE,
  )
  const themeState = useMemo(() => normalizeThemeState(storedThemeState), [storedThemeState])

  function setTheme(nextTheme: ThemeSelectionId) {
    if (nextTheme === 'customized') {
      setThemeState((currentState) => ({
        ...currentState,
        selectedId: 'customized',
      }))
      return
    }

    if (THEME_PRESET_IDS.includes(nextTheme as (typeof THEME_PRESET_IDS)[number])) {
      const preset = getThemePresetById(nextTheme as (typeof THEME_PRESET_IDS)[number])
      setThemeState((currentState) => ({
        ...currentState,
        selectedId: preset.id,
        activeScheme: preset.scheme,
      }))
      return
    }

    setThemeState((currentState) => ({
      ...normalizeThemeState(currentState),
      selectedId: nextTheme,
      activeScheme:
        normalizeThemeState(currentState).customSlots[nextTheme as CustomThemeSlotId] ??
        normalizeThemeState(currentState).activeScheme,
    }))
  }

  function updateActiveTheme(nextScheme: Partial<ThemeScheme>) {
    setThemeState((currentState) => ({
      ...normalizeThemeState(currentState),
      selectedId: 'customized',
      activeScheme: {
        ...normalizeThemeState(currentState).activeScheme,
        ...nextScheme,
      },
    }))
  }

  function saveCustomTheme(slotId: CustomThemeSlotId) {
    setThemeState((currentState) => ({
      ...normalizeThemeState(currentState),
      selectedId: slotId,
      customSlots: {
        ...normalizeThemeState(currentState).customSlots,
        [slotId]: { ...normalizeThemeState(currentState).activeScheme },
      },
    }))
  }

  const themeOptions = useMemo(
    () => [
      ...THEME_PRESET_IDS.map((themeId) => ({
        id: themeId,
        label: getThemeOptionLabel(themeId),
      })),
      { id: 'customized', label: 'Customized' },
      ...CUSTOM_THEME_SLOT_IDS.map((slotId) => ({
        id: slotId,
        label: getThemeOptionLabel(slotId),
        disabled: themeState.customSlots[slotId] === null,
      })),
    ],
    [themeState.customSlots],
  )

  useEffect(() => {
    applyThemeScheme(themeState.selectedId, themeState.activeScheme)
    const normalizedStoredThemeState = normalizeThemeState(storedThemeState)
    if (!areThemeStatesEqual(normalizedStoredThemeState, themeState)) {
      setThemeState(themeState)
    }
  }, [setThemeState, storedThemeState, themeState])

  return (
    <ThemeContext.Provider
      value={{
        theme: themeState.selectedId,
        themes: themeOptions,
        activeScheme: themeState.activeScheme,
        setTheme,
        updateActiveTheme,
        saveCustomTheme,
      }}
    >
      {children}
    </ThemeContext.Provider>
  )
}
