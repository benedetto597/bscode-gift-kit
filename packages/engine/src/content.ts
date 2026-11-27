import { TEXT_LIMITS, TIER_LIMITS, type Locale, type Tier } from './tiers';

export type MusicId = 'noche-de-paz' | 'jingle-bells';

export interface GiftContent {
  templateId: 'navidad';
  locale: Locale;
  to: string;
  from: string;
  memories: { photoId: string; caption: string }[];
  letter: string;
  finale?: { question: string; yes: string; yesAlt: string };
  music?: MusicId | null;
}

export type ValidationCode = 'too_long' | 'required' | 'too_many_photos' | 'premium_only';
export type ValidationResult = { ok: true } | { ok: false; errors: { field: string; code: ValidationCode }[] };

export const charLength = (s: string): number => Array.from(s).length;

export function validateContent(c: GiftContent, tier: Tier): ValidationResult {
  const limits = TIER_LIMITS[tier];
  const errors: { field: string; code: ValidationCode }[] = [];
  const text = (field: string, value: string | undefined, max: number, required: boolean) => {
    const v = value ?? '';
    if (required && v.trim() === '') errors.push({ field, code: 'required' });
    else if (charLength(v) > max) errors.push({ field, code: 'too_long' });
  };

  text('to', c.to, TEXT_LIMITS.name, true);
  text('from', c.from, TEXT_LIMITS.name, false);
  text('letter', c.letter, TEXT_LIMITS.letter, false);

  if (c.memories.length === 0) errors.push({ field: 'memories', code: 'required' });
  if (c.memories.length > limits.maxPhotos) errors.push({ field: 'memories', code: 'too_many_photos' });
  c.memories.forEach((m, i) => text(`memories.${i}.caption`, m.caption, TEXT_LIMITS.caption, false));

  if (c.finale) {
    if (!limits.customFinale) errors.push({ field: 'finale', code: 'premium_only' });
    text('finale.question', c.finale.question, TEXT_LIMITS.question, true);
    text('finale.yes', c.finale.yes, TEXT_LIMITS.button, true);
    text('finale.yesAlt', c.finale.yesAlt, TEXT_LIMITS.button, true);
  }
  if (c.music && !limits.music) errors.push({ field: 'music', code: 'premium_only' });

  return errors.length ? { ok: false, errors } : { ok: true };
}
