import { describe, expect, it } from 'vitest';
import {
  DecryptError, decryptBytes, decryptJson, encryptBytes, encryptJson,
  fromBase64Url, generateKey, randomId, toBase64Url,
} from '../src/index';

describe('crypto', () => {
  it('roundtrips bytes', async () => {
    const key = await generateKey();
    const data = new Uint8Array([0, 1, 2, 250, 255]);
    const blob = await encryptBytes(key, data);
    expect(await decryptBytes(key, blob)).toEqual(data);
  });

  it('roundtrips UTF-8 JSON with "Ñandú 🎄"', async () => {
    const key = await generateKey();
    const value = { to: 'Ñandú 🎄', n: 3 };
    const blob = await encryptJson(key, value);
    expect(await decryptJson(key, blob)).toEqual(value);
  });

  it('two encryptions of same data differ (random IV)', async () => {
    const key = await generateKey();
    const data = new TextEncoder().encode('same');
    const a = await encryptBytes(key, data);
    const b = await encryptBytes(key, data);
    expect(toBase64Url(a)).not.toBe(toBase64Url(b));
    expect(a.length).toBe(12 + data.length + 16);
  });

  it('decrypt with wrong key throws DecryptError', async () => {
    const blob = await encryptBytes(await generateKey(), new Uint8Array([1]));
    await expect(decryptBytes(await generateKey(), blob)).rejects.toBeInstanceOf(DecryptError);
  });

  it('tampered blob throws DecryptError', async () => {
    const key = await generateKey();
    const blob = await encryptBytes(key, new Uint8Array([1, 2, 3]));
    blob[blob.length - 1] = (blob[blob.length - 1] ?? 0) ^ 0xff;
    await expect(decryptBytes(key, blob)).rejects.toBeInstanceOf(DecryptError);
  });

  it('generateKey returns 43 chars', async () => {
    const key = await generateKey();
    expect(key).toMatch(/^[A-Za-z0-9_-]{43}$/);
  });

  it('fromBase64Url rejects "a+b/"', () => {
    expect(() => fromBase64Url('a+b/')).toThrow('invalid base64url');
  });

  it('randomId defaults to 22 chars', () => {
    expect(randomId()).toMatch(/^[A-Za-z0-9_-]{22}$/);
  });
});
