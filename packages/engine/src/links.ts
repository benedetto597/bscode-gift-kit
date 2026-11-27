const KEY_RE = /^[A-Za-z0-9_-]{43}$/;
const TOKEN_RE = /^[A-Za-z0-9_-]{1,128}$/;

export const buildShareUrl = (origin: string, giftId: string, key: string): string =>
  `${origin}/g/${giftId}#k=${key}`;

export const buildEditUrl = (origin: string, giftId: string, key: string, editToken: string): string =>
  `${origin}/editar/${giftId}#k=${key}&t=${editToken}`;

export function parseFragment(hash: string): { key?: string; editToken?: string } {
  const params = new URLSearchParams(hash.replace(/^#/, ''));
  const out: { key?: string; editToken?: string } = {};
  const k = params.get('k');
  const t = params.get('t');
  if (k && KEY_RE.test(k)) out.key = k;
  if (out.key && t && TOKEN_RE.test(t)) out.editToken = t;
  return out;
}
