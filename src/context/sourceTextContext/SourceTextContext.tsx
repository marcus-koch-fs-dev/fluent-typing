import { createContext, useContext, useEffect, useMemo, type ReactNode } from 'react';
import { useLocalStorageJsonState } from '@/hooks/useLocalStorageJsonState';
import {
  standardSources,
  type SourceText,
} from '@/models/dictation/dictationTextModel';
import { getSourcePreviewText } from '@lib/dictationTextUtils';
import type {
  ContextValue,
  CreateInput,
  DeleteResult,
  State,
  TextResult,
  UpdateInput,
} from './sourceTextContext.type';
import {
  createUserText,
  deleteUserText,
  selectText as selectNextText,
  updateUserText,
} from './sourceTextContext.utils';

const sourceStateStorageKey = 'fluent-typing.source-text-state';
const legacyUserSourcesStorageKey = 'fluent-typing.user-sources';
const legacySelectedSourceIdStorageKey = 'fluent-typing.selected-source-id';

const SourceTextContext = createContext<ContextValue | null>(null);

type SourceTextProviderProps = {
  children: ReactNode;
};

function getDefaultState(): State {
  return {
    userSources: [],
    selectedSourceId: standardSources[0]?.id ?? '',
  };
}

function readLegacyState(): State {
  if (typeof window === 'undefined') return getDefaultState();

  const rawUserSources = localStorage.getItem(legacyUserSourcesStorageKey);
  const rawSelectedSourceId = localStorage.getItem(legacySelectedSourceIdStorageKey);

  let userSources: SourceText[] = [];
  if (rawUserSources) {
    try {
      userSources = JSON.parse(rawUserSources) as SourceText[];
    } catch {
      userSources = [];
    }
  }

  let selectedSourceId = standardSources[0]?.id ?? '';
  if (rawSelectedSourceId) {
    try {
      selectedSourceId = JSON.parse(rawSelectedSourceId) as string;
    } catch {
      selectedSourceId = standardSources[0]?.id ?? '';
    }
  }

  return { userSources, selectedSourceId };
}

function getInitialState(): State {
  if (typeof window === 'undefined') return getDefaultState();
  if (localStorage.getItem(sourceStateStorageKey)) return getDefaultState();
  return readLegacyState();
}

export function SourceTextProvider({ children }: SourceTextProviderProps) {
  const [sourceState, setSourceState] = useLocalStorageJsonState<State>(
    sourceStateStorageKey,
    getInitialState()
  );

  const { userSources, selectedSourceId } = sourceState;

  const sources = useMemo(() => [...standardSources, ...userSources], [userSources]);
  const selectedSource = useMemo(
    () => sources.find((source) => source.id === selectedSourceId) ?? sources[0],
    [selectedSourceId, sources]
  );

  useEffect(() => {
    if (!sources.length) return;
    if (sources.some((source) => source.id === selectedSourceId)) return;
    setSourceState((current) => ({
      ...current,
      selectedSourceId: sources[0].id,
    }));
  }, [selectedSourceId, setSourceState, sources]);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    localStorage.removeItem(legacyUserSourcesStorageKey);
    localStorage.removeItem(legacySelectedSourceIdStorageKey);
  }, []);

  function selectText(textId: string) {
    const result = selectNextText({ textId, sources, state: sourceState });
    if (!result.ok) return;

    const nextState = result.nextState;
    if (!nextState) return;
    setSourceState(() => nextState);
  }

  function createUserTextEntry(input: CreateInput): TextResult {
    const result = createUserText({ input, state: sourceState });
    if (!result.ok) return { ok: false, error: result.error };
    const nextState = result.nextState;
    const userText = result.userText;
    if (!nextState || !userText) {
      return { ok: false, error: 'Unable to create user text.' };
    }

    setSourceState(() => nextState);
    return { ok: true, userText };
  }

  function updateUserTextEntry(input: UpdateInput): TextResult {
    const result = updateUserText({ input, state: sourceState });
    if (!result.ok) return { ok: false, error: result.error };
    const nextState = result.nextState;
    const userText = result.userText;
    if (!nextState || !userText) return { ok: false, error: 'Unable to update user text.' };

    setSourceState(() => nextState);
    return { ok: true, userText };
  }

  function deleteUserTextEntry(textId: string): DeleteResult {
    const result = deleteUserText({
      textId,
      state: sourceState,
      fallbackSelectedSourceId: standardSources[0]?.id,
    });
    if (!result.ok) return { ok: false, error: result.error };
    const nextState = result.nextState;
    if (!nextState) return { ok: false, error: 'Unable to delete user text.' };

    setSourceState(() => nextState);
    return { ok: true };
  }

  if (!selectedSource) {
    throw new Error('No source text available. Please define at least one standard source.');
  }

  const previewText = getSourcePreviewText(selectedSource.content, 10);

  return (
    <SourceTextContext.Provider
      value={{
        sources,
        selectedSourceId,
        selectedSource,
        previewText,
        selectText,
        createUserText: createUserTextEntry,
        updateUserText: updateUserTextEntry,
        deleteUserText: deleteUserTextEntry,
      }}
    >
      {children}
    </SourceTextContext.Provider>
  );
}

// eslint-disable-next-line react-refresh/only-export-components
export function useSourceTextContext() {
  const context = useContext(SourceTextContext);
  if (!context) {
    throw new Error('useSourceTextContext must be used within SourceTextProvider');
  }

  return context;
}
