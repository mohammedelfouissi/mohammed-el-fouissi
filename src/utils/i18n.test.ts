import { describe, expect, it } from 'vitest';
import { toStringArray } from './i18n';

describe('toStringArray', () => {
  it('keeps string entries and drops invalid values', () => {
    expect(toStringArray(['Python', 42, null, 'React'])).toEqual(['Python', 'React']);
  });

  it('returns an empty array for non-array translations', () => {
    expect(toStringArray('missing translation')).toEqual([]);
    expect(toStringArray(undefined)).toEqual([]);
  });
});
