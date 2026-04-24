export type Locale = 'en' | 'pt' | 'es';

export const LOCALES: readonly Locale[] = ['en', 'pt', 'es'] as const;

export const DEFAULT_LOCALE: Locale = 'en';

export interface ExperienceEntry {
  company: string;
  dates: string;
  roleKey: string;
  descKey: string;
  suffixKey?: string;
}

export interface TypewriterToken {
  text: string;
  cls?: 'kw' | 'str' | 'mth' | 'ann' | 'pnc' | '';
}

export type TypewriterLine = TypewriterToken[];
