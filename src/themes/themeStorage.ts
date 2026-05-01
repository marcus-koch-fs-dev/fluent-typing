import {
  THEME_STORAGE_KEY,
  type CustomThemes,
  type StoredThemeState,
  type ThemeId,
} from '@/themes/themes';

function getThemeStorageContent() {
  try {
    const storedValue = localStorage.getItem(THEME_STORAGE_KEY);
    return storedValue ? (JSON.parse(storedValue) as Partial<StoredThemeState>) : null;
  } catch {
    return null;
  }
}

export function getCustomThemes(): CustomThemes | null {
  return getThemeStorageContent()?.customThemes ?? null;
}

export function getCurrentThemeId(): ThemeId | null {
  return getThemeStorageContent()?.currentThemeId ?? null;
}

export function getStoredThemeState(): Partial<StoredThemeState> | null {
  return getThemeStorageContent();
}

export function createCustomThemes(
  currentThemeId: ThemeId,
  customThemes: CustomThemes
): StoredThemeState {
  return {
    currentThemeId,
    customThemes,
  };
}

export function storeCustomThemes(currentThemeId: ThemeId, customThemes: CustomThemes) {
  localStorage.setItem(
    THEME_STORAGE_KEY,
    JSON.stringify(createCustomThemes(currentThemeId, customThemes))
  );
}
