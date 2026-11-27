import type { GiftContent } from '@bscode/engine';
import { cleanup, fireEvent, render, screen } from '@testing-library/preact';
import { afterEach, describe, expect, it } from 'vitest';
import gift from '../gift.json';
import { KitApp, SHOP_URL } from '../src/KitApp';

afterEach(cleanup);

describe('kit', () => {
  it('kit renders gift.json content with watermark', () => {
    render(<KitApp gift={gift as GiftContent} />);
    expect(screen.getByText('Para Ana')).toBeTruthy();
    expect(screen.getByRole('link', { name: /Crea el tuyo/ }).getAttribute('href')).toBe(SHOP_URL);
  });

  it('maps photos to the photos folder', () => {
    render(<KitApp gift={gift as GiftContent} photosBase="./photos/" />);
    fireEvent.click(screen.getByRole('button', { name: /Para Ana/ }));
    fireEvent.click(screen.getByRole('button', { name: 'Abrir recuerdo 1' }));
    expect(screen.getByRole('dialog').querySelector('img')!.getAttribute('src')).toBe('./photos/posada.svg');
  });

  it('shows validation errors for a broken gift.json', () => {
    render(<KitApp gift={{ ...(gift as GiftContent), to: '' }} />);
    expect(screen.getByText('gift.json has errors')).toBeTruthy();
  });
});
