import { getExpectedTypedText, isChunkComplete, normalizeSessionText } from './sessionProgress';

describe('sessionProgress', () => {
  it('normalizes whitespace for continuous typing checks', () => {
    expect(normalizeSessionText('const   value = 1;\n\nreturn value;')).toBe(
      'const value = 1; return value;'
    );
  });

  it('builds the expected cumulative text up to the current chunk', () => {
    expect(getExpectedTypedText(['const value =', '1;', 'return value;'], 1)).toBe(
      'const value = 1;'
    );
  });

  it('accepts a chunk once the continuous typed field contains the exact cumulative text', () => {
    expect(isChunkComplete('const value = 1;', ['const value =', '1;'], 1)).toBe(true);
  });

  it('keeps the gate closed while the current chunk is still incomplete', () => {
    expect(isChunkComplete('const value =', ['const value =', '1;'], 1)).toBe(false);
  });
});
