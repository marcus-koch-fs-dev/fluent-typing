import type { SourceText } from '@/models/dictation/dictationTextModel';

export interface State {
  userSources: SourceText[];
  selectedSourceId: string;
}

export interface CreateInput {
  title: string;
  content: string;
}

export interface UpdateInput {
  userTextId: string;
  title: string;
  content: string;
}

export interface BaseResult {
  ok: boolean;
  error?: string;
}

export interface TextResult extends BaseResult {
  userText?: SourceText;
}

export interface StateResult extends BaseResult {
  nextState?: State;
}

export interface TextStateResult extends StateResult {
  userText?: SourceText;
}

export type DeleteResult = BaseResult;

export interface ContextValue {
  sources: SourceText[];
  selectedSourceId: string;
  selectedSource: SourceText;
  previewText: string;
  selectText: (textId: string) => void;
  createUserText: (input: CreateInput) => TextResult;
  updateUserText: (input: UpdateInput) => TextResult;
  deleteUserText: (textId: string) => DeleteResult;
}

export interface ValidationError {
  ok: false;
  error: string;
}

export interface ValidationOk {
  ok: true;
  normalizedTitle: string;
  normalizedContent: string;
}

export type Validation = ValidationOk | ValidationError;

export interface SelectInput {
  textId: string;
  sources: SourceText[];
  state: State;
}

export interface CreateArgs {
  input: CreateInput;
  state: State;
}

export interface UpdateArgs {
  input: UpdateInput;
  state: State;
}

export interface DeleteArgs {
  textId: string;
  state: State;
  fallbackSelectedSourceId?: string;
}
