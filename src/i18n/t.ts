import en from './en.json';
import pt from './pt.json';
import es from './es.json';
import type { Locale } from '../types';

const bundles = { en, pt, es } as const;

type Bundle = typeof en;

function lookup(obj: unknown, path: string): string | undefined {
  const parts = path.split('.');
  let current: unknown = obj;
  for (const part of parts) {
    if (typeof current !== 'object' || current === null) return undefined;
    current = (current as Record<string, unknown>)[part];
  }
  return typeof current === 'string' ? current : undefined;
}

export function getT(locale: Locale): (key: string) => string {
  const bundle = bundles[locale] as Bundle;
  return (key: string) => lookup(bundle, key) ?? key;
}
