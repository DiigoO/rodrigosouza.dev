import { describe, it, expect } from 'vitest';
import { flatten, renderUpTo } from './typewriter';
import type { TypewriterLine } from '../types';

const line: TypewriterLine = [
  { text: 'new ', cls: 'kw' },
  { text: 'Thing', cls: 'mth' },
  { text: '()', cls: 'pnc' },
];

describe('flatten', () => {
  it('concatenates all token texts', () => {
    expect(flatten(line)).toBe('new Thing()');
  });

  it('returns empty string for empty line', () => {
    expect(flatten([])).toBe('');
  });
});

describe('renderUpTo', () => {
  it('returns empty string when n=0', () => {
    expect(renderUpTo(line, 0)).toBe('');
  });

  it('renders first N chars with class spans', () => {
    const html = renderUpTo(line, 4);
    expect(html).toBe('<span class="kw">new </span>');
  });

  it('renders across token boundaries', () => {
    const html = renderUpTo(line, 6);
    expect(html).toBe('<span class="kw">new </span><span class="mth">Th</span>');
  });

  it('renders all tokens when n ≥ total length', () => {
    const html = renderUpTo(line, 100);
    expect(html).toBe(
      '<span class="kw">new </span><span class="mth">Thing</span><span class="pnc">()</span>'
    );
  });

  it('escapes HTML special characters in token text', () => {
    const dangerous: TypewriterLine = [{ text: '<script>', cls: 'kw' }];
    const html = renderUpTo(dangerous, 100);
    expect(html).toBe('<span class="kw">&lt;script&gt;</span>');
  });

  it('omits class attribute when cls is empty or missing', () => {
    const noClass: TypewriterLine = [{ text: 'plain' }];
    const html = renderUpTo(noClass, 5);
    expect(html).toBe('plain');
  });
});
