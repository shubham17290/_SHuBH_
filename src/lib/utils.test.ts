import { describe, expect, it } from 'vitest';

import { cx } from './utils';

describe('cx', () => {
  it('joins class names with single spaces', () => {
    expect(cx('a', 'b', 'c')).toBe('a b c');
  });

  it('filters falsy inputs (variant switches, conditional classes)', () => {
    expect(cx('base', false, undefined, null, '', 'active')).toBe('base active');
  });

  it('returns an empty string when every input is falsy', () => {
    expect(cx(false, '', null, undefined)).toBe('');
  });
});
