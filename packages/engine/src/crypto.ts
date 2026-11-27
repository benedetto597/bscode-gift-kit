import { fromBase64Url, toBase64Url } from './base64url';

const IV_BYTES = 12;
const KEY_BYTES = 32;

export class DecryptError extends Error {
  constructor(message = 'decrypt failed') {
    super(message);
    this.name = 'DecryptError';
  }
}

const subtle = () => crypto.subtle;
// WebCrypto typings require ArrayBuffer-backed views; our inputs never use SharedArrayBuffer.
const bs = (u: Uint8Array): BufferSource => u as Uint8Array<ArrayBuffer>;

export function randomBytes(n: number): Uint8Array {
  return crypto.getRandomValues(new Uint8Array(n));
}

export function randomId(bytes = 16): string {
  return toBase64Url(randomBytes(bytes));
}

export async function generateKey(): Promise<string> {
  return toBase64Url(randomBytes(KEY_BYTES));
}

async function importKey(key: string): Promise<CryptoKey> {
  let raw: Uint8Array;
  try {
    raw = fromBase64Url(key);
  } catch {
    throw new DecryptError('invalid key');
  }
  if (raw.length !== KEY_BYTES) throw new DecryptError('invalid key');
  return subtle().importKey('raw', bs(raw), 'AES-GCM', false, ['encrypt', 'decrypt']);
}

export async function encryptBytes(key: string, data: Uint8Array): Promise<Uint8Array> {
  const iv = randomBytes(IV_BYTES);
  const ct = new Uint8Array(await subtle().encrypt({ name: 'AES-GCM', iv: bs(iv) }, await importKey(key), bs(data)));
  const out = new Uint8Array(IV_BYTES + ct.length);
  out.set(iv, 0);
  out.set(ct, IV_BYTES);
  return out;
}

export async function decryptBytes(key: string, blob: Uint8Array): Promise<Uint8Array> {
  const cryptoKey = await importKey(key);
  if (blob.length < IV_BYTES + 16) throw new DecryptError('blob too short');
  try {
    const pt = await subtle().decrypt(
      { name: 'AES-GCM', iv: bs(blob.subarray(0, IV_BYTES)) },
      cryptoKey,
      bs(blob.subarray(IV_BYTES)),
    );
    return new Uint8Array(pt);
  } catch {
    throw new DecryptError();
  }
}

export async function encryptJson(key: string, value: unknown): Promise<Uint8Array> {
  return encryptBytes(key, new TextEncoder().encode(JSON.stringify(value)));
}

export async function decryptJson<T>(key: string, blob: Uint8Array): Promise<T> {
  const bytes = await decryptBytes(key, blob);
  try {
    return JSON.parse(new TextDecoder().decode(bytes)) as T;
  } catch {
    throw new DecryptError('invalid payload');
  }
}
