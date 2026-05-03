import { createContext, useEffect, useMemo, useState, type ReactNode } from 'react';
import {
  THEME_PRESETS,
  getCustomThemeLabel,
  isCustomThemeId,
  type CustomThemeId,
  type CustomThemes,
  type DefaultThemeId,
  type ThemeColorGroup,
  type ThemeColorKey,
  type ThemeId,
  type ThemeScheme,
} from '@/themes/themes';
import { getCurrentThemeId, getStoredThemeState, storeCustomThemes } from '@/themes/themeStorage';

export type ThemeContextValue = {
  themeId: ThemeId;
  theme: ThemeScheme;
  customThemes: CustomThemes;
  activeCustomThemeId: CustomThemeId | null;
  setTheme: (themeId: ThemeId) => void;
  updateCustomThemeColor: <TGroup extends ThemeColorGroup>(
    group: TGroup,
    key: ThemeColorKey<TGroup>,
    value: string
  ) => void;
};

export const ThemeContext = createContext<ThemeContextValue | null>(null);

type ThemeProviderProps = {
  children: ReactNode;
};

function cloneTheme(theme: ThemeScheme): ThemeScheme {
  return {
    label: theme.label,
    background: { ...theme.background },
    text: { ...theme.text },
    feedback: { ...theme.feedback },
    ui: { ...theme.ui },
  };
}

function getDefaultTheme(themeId: ThemeId) {
  return isCustomThemeId(themeId) ? THEME_PRESETS.dark : THEME_PRESETS[themeId as DefaultThemeId];
}

function mergeThemeScheme(baseTheme: ThemeScheme, partialTheme: Partial<ThemeScheme>): ThemeScheme {
  return {
    label: partialTheme.label ?? baseTheme.label,
    background: {
      ...baseTheme.background,
      ...partialTheme.background,
    },
    text: {
      ...baseTheme.text,
      ...partialTheme.text,
    },
    feedback: {
      ...baseTheme.feedback,
      ...partialTheme.feedback,
    },
    ui: {
      ...baseTheme.ui,
      ...partialTheme.ui,
    },
  };
}

function applyThemeScheme(theme: ThemeScheme) {
  const rootStyle = document.documentElement.style;
  const themeEntries = Object.entries(theme).filter(([group]) => group !== 'label');

  for (const [group, values] of themeEntries) {
    for (const [key, value] of Object.entries(values)) {
      rootStyle.setProperty(`--theme-${group}-${key}`, value);
    }
  }
}

export function ThemeProvider({ children }: ThemeProviderProps) {
  const [themeId, setThemeId] = useState<ThemeId>(() => getCurrentThemeId() ?? 'dark');
  const [customThemes, setCustomThemes] = useState<CustomThemes>(
    () => getStoredThemeState()?.customThemes ?? {}
  );

  const theme = useMemo(() => {
    if (isCustomThemeId(themeId) && customThemes[themeId]) {
      return mergeThemeScheme(getDefaultTheme(themeId), customThemes[themeId] as Partial<ThemeScheme>);
    }

    return getDefaultTheme(themeId);
  }, [customThemes, themeId]);

  const activeCustomThemeId = isCustomThemeId(themeId) ? themeId : null;

  function persist(nextThemeId: ThemeId, nextCustomThemes: CustomThemes) {
    setThemeId(nextThemeId);
    setCustomThemes(nextCustomThemes);
    storeCustomThemes(nextThemeId, nextCustomThemes);
  }

  function setTheme(nextThemeId: ThemeId) {
    if (!isCustomThemeId(nextThemeId)) {
      setThemeId(nextThemeId);
      storeCustomThemes(nextThemeId, customThemes);
      return;
    }

    if (customThemes[nextThemeId]) {
      persist(nextThemeId, customThemes);
      return;
    }

    const nextCustomThemes = {
      ...customThemes,
      [nextThemeId]: {
        ...cloneTheme(theme),
        label: getCustomThemeLabel(nextThemeId),
      },
    };

    persist(nextThemeId, nextCustomThemes);
  }

  function updateCustomThemeColor<TGroup extends ThemeColorGroup>(
    group: TGroup,
    key: ThemeColorKey<TGroup>,
    value: string
  ) {
    if (!activeCustomThemeId) {
      return;
    }

    const currentCustomTheme =
      customThemes[activeCustomThemeId] ??
      ({
        ...cloneTheme(theme),
        label: getCustomThemeLabel(activeCustomThemeId),
      } satisfies ThemeScheme);

    const nextCustomTheme = {
      ...mergeThemeScheme(getDefaultTheme(activeCustomThemeId), currentCustomTheme),
      [group]: {
        ...currentCustomTheme[group],
        [key]: value,
      },
    } as ThemeScheme;

    persist(activeCustomThemeId, {
      ...customThemes,
      [activeCustomThemeId]: nextCustomTheme,
    });
  }

  useEffect(() => {
    applyThemeScheme(theme);
  }, [theme]);

  return (
    <ThemeContext.Provider
      value={{
        themeId,
        theme,
        customThemes,
        activeCustomThemeId,
        setTheme,
        updateCustomThemeColor,
      }}
    >
      {children}
    </ThemeContext.Provider>
  );
}
