import dictateFontOptionsJson from '@/themes/fonts.json';

export type DictateFontFamily = {
  label: string;
  cssValue: string;
};

export type DictateFontFamilyId = keyof typeof dictateFontOptionsJson;

export type DictateSettings = {
  workspaceWidth?: number;
  fontSize?: number;
  lineHeight?: number;
  letterSpacing?: number;
  fontFamily?: DictateFontFamilyId;
};

export const dictateFontFamilies = dictateFontOptionsJson as Record<
  DictateFontFamilyId,
  DictateFontFamily
>;

export const dictateFontFamilyList = Object.entries(dictateFontFamilies).map(([id, value]) => ({
  id: id as DictateFontFamilyId,
  label: value.label,
}));

export const defaultDictateSettings: DictateSettings = {
  workspaceWidth: 52,
  fontSize: 20,
  lineHeight: 1.45,
  letterSpacing: 0,
  fontFamily: 'space-grotesk',
};
