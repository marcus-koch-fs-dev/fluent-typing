export type CharacterComparisonState = 'pending' | 'correct' | 'wrong' | 'case-mismatch';

export type CharacterComparison = {
  char: string;
  state: CharacterComparisonState;
};

export function compareChars(
  typedChar: string,
  referenceChar: string | undefined
): CharacterComparisonState {
  if (typedChar === referenceChar) {
    return 'correct';
  }

  if (
    typeof referenceChar === 'string' &&
    typedChar.toLowerCase() === referenceChar.toLowerCase()
  ) {
    return 'case-mismatch';
  }

  return 'wrong';
}

export function compareTypedText(
  typedText: string,
  referenceText: string
): CharacterComparison[] {
  const referenceChars = Array.from(referenceText);

  return Array.from(typedText).map((char, index) => ({
    char,
    state: compareChars(char, referenceChars[index]),
  }));
}
