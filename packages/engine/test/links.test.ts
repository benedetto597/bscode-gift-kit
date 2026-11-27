import { describe, expect, it } from 'vitest';
import { buildEditUrl, buildShareUrl, parseFragment } from '../src/index';

const KEY = 'A'.repeat(43);

describe('links', () => {
  it('buildShareUrl', () => expect(buildShareUrl('https://x.dev', 'gid', KEY)).toBe(`https://x.dev/g/gid#k=${KEY}`));
  it('buildEditUrl', () => expect(buildEditUrl('https://x.dev', 'gid', KEY, 'tok')).toBe(`https://x.dev/editar/gid#k=${KEY}&t=tok`));
  it('parseFragment reads key and token', () => expect(parseFragment(`#k=${KEY}&t=abc`)).toEqual({ key: KEY, editToken: 'abc' }));
  it('parseFragment rejects short key', () => expect(parseFragment('#k=short')).toEqual({}));
  it('parseFragment handles empty hash', () => expect(parseFragment('')).toEqual({}));
});
