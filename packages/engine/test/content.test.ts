import { describe, expect, it } from 'vitest';
import { type GiftContent, TIER_LIMITS, validateContent } from '../src/index';

const base = (n: number): GiftContent => ({
  templateId: 'navidad',
  locale: 'es',
  to: 'Ana',
  from: 'Edgar',
  memories: Array.from({ length: n }, (_, i) => ({ photoId: `p${i}`, caption: `Recuerdo ${i}` })),
  letter: 'Feliz Navidad',
  music: null,
});

const codes = (r: ReturnType<typeof validateContent>) => (r.ok ? [] : r.errors.map((e) => `${e.field}:${e.code}`));

describe('validateContent', () => {
  it('tier limits match the spec', () => {
    expect(TIER_LIMITS.free).toEqual({ maxPhotos: 3, lifetimeDays: 30, editHours: 24, music: false, customFinale: false, watermark: true });
    expect(TIER_LIMITS.premium).toEqual({ maxPhotos: 12, lifetimeDays: 365, editHours: 168, music: true, customFinale: true, watermark: false });
  });
  it('free accepts 3 memories', () => expect(validateContent(base(3), 'free')).toEqual({ ok: true }));
  it('free rejects 4 memories (too_many_photos)', () => expect(codes(validateContent(base(4), 'free'))).toContain('memories:too_many_photos'));
  it('free rejects finale (premium_only)', () => {
    const c = { ...base(1), finale: { question: '¿Sí?', yes: 'Sí', yesAlt: 'Claro' } };
    expect(codes(validateContent(c, 'free'))).toContain('finale:premium_only');
  });
  it('free rejects music (premium_only)', () => {
    expect(codes(validateContent({ ...base(1), music: 'noche-de-paz' }, 'free'))).toContain('music:premium_only');
  });
  it('premium accepts 12 memories with finale and music', () => {
    const c = { ...base(12), music: 'jingle-bells' as const, finale: { question: '¿Cenamos?', yes: '¡Sí!', yesAlt: '¡Claro!' } };
    expect(validateContent(c, 'premium')).toEqual({ ok: true });
  });
  it('premium rejects 13 memories', () => expect(codes(validateContent(base(13), 'premium'))).toContain('memories:too_many_photos'));
  it('caption of 121 chars → too_long', () => {
    const c = base(1);
    c.memories[0]!.caption = 'a'.repeat(121);
    expect(codes(validateContent(c, 'free'))).toContain('memories.0.caption:too_long');
  });
  it('to is required', () => expect(codes(validateContent({ ...base(1), to: '  ' }, 'free'))).toContain('to:required'));
  it('needs at least one memory', () => expect(codes(validateContent(base(0), 'free'))).toContain('memories:required'));
  it('accents/emoji count as characters not bytes', () => {
    const c = { ...base(1), to: 'ñ🎄'.repeat(20) }; // 40 chars, >40 bytes
    expect(validateContent(c, 'free')).toEqual({ ok: true });
    expect(codes(validateContent({ ...c, to: c.to + 'x' }, 'free'))).toContain('to:too_long');
  });
  it('letter over 600 → too_long', () => expect(codes(validateContent({ ...base(1), letter: 'x'.repeat(601) }, 'free'))).toContain('letter:too_long'));
});
