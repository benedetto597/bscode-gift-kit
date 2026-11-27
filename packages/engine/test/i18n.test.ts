import { describe, expect, it } from 'vitest';
import { t } from '../src/index';

describe('i18n', () => {
  it('returns Spanish and English', () => {
    expect(t('es', 'unlock.title')).not.toBe(t('en', 'unlock.title'));
  });
  it('interpolates vars', () => {
    expect(t('es', 'tree.counter', { opened: 2, total: 5 })).toBe('2 de 5 recuerdos');
    expect(t('en', 'tree.counter', { opened: 2, total: 5 })).toBe('2 of 5 memories');
  });
});
