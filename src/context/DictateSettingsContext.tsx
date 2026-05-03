import { createContext, useEffect, useState, type ReactNode } from 'react';
import {
  defaultDictateSettings,
  type DictateSettings,
} from '@/themes/dictateSettings';

const dictateSettingsStorageKey = 'fluent-typing.dictate-settings';
const readStored = localStorage.getItem(dictateSettingsStorageKey);
const storedValue = readStored ? (JSON.parse(readStored) as DictateSettings) : defaultDictateSettings;

export type DictateSettingsContextValue = {
  settings: DictateSettings;
  setSettings: React.Dispatch<React.SetStateAction<DictateSettings>>;
};

export const DictateSettingsContext = createContext<DictateSettingsContextValue | null>(null);

type DictateSettingsProviderProps = {
  children: ReactNode;
};

export function DictateSettingsProvider({ children }: DictateSettingsProviderProps) {
  const [settings, setSettings] = useState<DictateSettings>(storedValue);
  const mergedSettings = { ...defaultDictateSettings, ...settings };

  useEffect(() => {
    if (typeof window === 'undefined') return;
    localStorage.setItem(dictateSettingsStorageKey, JSON.stringify(settings));
  }, [settings]);

  return (
    <DictateSettingsContext.Provider
      value={{
        settings: mergedSettings,
        setSettings,
      }}
    >
      {children}
    </DictateSettingsContext.Provider>
  );
}
