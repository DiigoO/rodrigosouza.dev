import { describe, it, expect } from 'vitest';
import { getT } from './t';

describe('getT', () => {
  it('returns translated string for known nested key in en', () => {
    const t = getT('en');
    expect(t('nav.home')).toBe('home');
  });

  it('returns translated string for known nested key in pt', () => {
    const t = getT('pt');
    expect(t('nav.home')).toBe('início');
  });

  it('returns translated string for known nested key in es', () => {
    const t = getT('es');
    expect(t('nav.home')).toBe('inicio');
  });

  it('returns the key itself if path is not found (fallback)', () => {
    const t = getT('en');
    expect(t('nonexistent.path')).toBe('nonexistent.path');
  });

  it('returns a deeply nested key', () => {
    const t = getT('en');
    expect(t('experience.mercadoPago.role')).toBe('Senior Software Engineer');
  });
});
