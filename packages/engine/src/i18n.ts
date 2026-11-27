import { en } from './locales/en';
import { es } from './locales/es';
import type { Locale } from './tiers';

export type MessageKey = keyof typeof es;
export type Messages = Record<MessageKey, string>;

const dictionaries: Record<Locale, Messages> = { es, en };

export function t(locale: Locale, key: MessageKey, vars?: Record<string, string | number>): string {
  const template = dictionaries[locale][key] ?? dictionaries.es[key];
  return vars ? template.replace(/\{(\w+)\}/g, (m, name: string) => (name in vars ? String(vars[name]) : m)) : template;
}
