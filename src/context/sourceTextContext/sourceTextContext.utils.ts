import { normalizeSourceTitle } from '@/lib/dictationTextUtils';
import type { SourceText } from '@/models/dictation/dictationTextModel';
import type {
  CreateArgs,
  DeleteArgs,
  SelectInput,
  StateResult,
  TextStateResult,
  UpdateArgs,
  Validation,
} from './sourceTextContext.type';

export function normalizeTextContent(content: string) {
  return content.trim();
}

export function isDuplicateUserTextTitle(
  title: string,
  state: { userSources: SourceText[] },
  ignoredTextId?: string
) {
  const normalizedTitle = title.toLocaleLowerCase();
  return state.userSources.some((text) => {
    if (text.id === ignoredTextId) return false;
    return text.title.toLocaleLowerCase() === normalizedTitle;
  });
}

export function generateUserTextId() {
  return `user-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
}

export function resolveSelectableTextId(textId: string, texts: SourceText[]) {
  if (!texts.some((text) => text.id === textId)) return null;
  return textId;
}

export function validateUserTextInput(
  title: string,
  content: string,
  state: { userSources: SourceText[] },
  ignoredTextId?: string
): Validation {
  const normalizedTitle = normalizeSourceTitle(title);
  const normalizedContent = normalizeTextContent(content);

  if (!normalizedTitle) return { ok: false, error: 'Please enter a title before saving.' };
  if (!normalizedContent) return { ok: false, error: 'Please enter text content before saving.' };
  if (isDuplicateUserTextTitle(normalizedTitle, state, ignoredTextId)) {
    return { ok: false, error: 'A user text with this title already exists.' };
  }

  return { ok: true, normalizedTitle, normalizedContent };
}

export function buildUserText(title: string, content: string): SourceText {
  return {
    id: generateUserTextId(),
    title,
    content,
    sourceType: 'user',
  };
}

export function updateUserTextList(userTexts: SourceText[], updatedText: SourceText) {
  return userTexts.map((text) => (text.id === updatedText.id ? updatedText : text));
}

export function removeUserTextFromList(userTexts: SourceText[], removedTextId: string) {
  return userTexts.filter((text) => text.id !== removedTextId);
}

export function selectText({
  textId,
  sources,
  state,
}: SelectInput): StateResult {
  const nextSelectedSourceId = resolveSelectableTextId(textId, sources);
  if (!nextSelectedSourceId) return { ok: false };

  return {
    ok: true,
    nextState: {
      ...state,
      selectedSourceId: nextSelectedSourceId,
    },
  };
}

export function createUserText({
  input,
  state,
}: CreateArgs): TextStateResult {
  const validation = validateUserTextInput(input.title, input.content, state);
  if (!validation.ok) return { ok: false, error: validation.error };

  const userText = buildUserText(validation.normalizedTitle, validation.normalizedContent);

  return {
    ok: true,
    userText,
    nextState: {
      userSources: [...state.userSources, userText],
      selectedSourceId: userText.id,
    },
  };
}

export function updateUserText({
  input,
  state,
}: UpdateArgs): TextStateResult {
  const currentUserText = state.userSources.find((source) => source.id === input.userTextId);
  if (!currentUserText) return { ok: false, error: 'Only user texts can be edited.' };

  const validation = validateUserTextInput(
    input.title,
    input.content,
    state,
    currentUserText.id
  );
  if (!validation.ok) return { ok: false, error: validation.error };

  const userText: SourceText = {
    ...currentUserText,
    title: validation.normalizedTitle,
    content: validation.normalizedContent,
  };

  return {
    ok: true,
    userText,
    nextState: {
      userSources: updateUserTextList(state.userSources, userText),
      selectedSourceId: userText.id,
    },
  };
}

export function deleteUserText({
  textId,
  state,
  fallbackSelectedSourceId,
}: DeleteArgs): StateResult {
  const userTextToDelete = state.userSources.find((source) => source.id === textId);
  if (!userTextToDelete) return { ok: false, error: 'Only user texts can be deleted.' };

  const nextUserSources = removeUserTextFromList(state.userSources, textId);
  if (state.selectedSourceId !== textId) {
    return {
      ok: true,
      nextState: {
        ...state,
        userSources: nextUserSources,
      },
    };
  }

  if (!fallbackSelectedSourceId) {
    return {
      ok: true,
      nextState: {
        ...state,
        userSources: nextUserSources,
      },
    };
  }

  return {
    ok: true,
    nextState: {
      userSources: nextUserSources,
      selectedSourceId: fallbackSelectedSourceId,
    },
  };
}
