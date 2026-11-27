import { type GiftContent } from '@bscode/engine';
import { cleanup, fireEvent, render, screen } from '@testing-library/preact';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { NavidadGift, defaultContent, startSnow } from '../src/index';

afterEach(cleanup);

const content = (n = 3): GiftContent => ({
  templateId: 'navidad',
  locale: 'es',
  to: 'Ana',
  from: 'Edgar',
  memories: Array.from({ length: n }, (_, i) => ({ photoId: `p${i}`, caption: `Recuerdo número ${i + 1}` })),
  letter: 'Gracias por este año.',
  music: null,
});
const urls = { p0: 'blob:0', p1: 'blob:1', p2: 'blob:2' };
const stage = (c: Element) => c.querySelector('[data-stage]')!.getAttribute('data-stage');

function openAllAndReachLetter() {
  fireEvent.click(screen.getByRole('button', { name: /Para Ana/ }));
  for (let i = 1; i <= 3; i++) {
    fireEvent.click(screen.getByRole('button', { name: `Abrir recuerdo ${i}` }));
    fireEvent.click(screen.getByRole('button', { name: 'Cerrar recuerdo' }));
  }
  fireEvent.click(screen.getByRole('button', { name: /Toca la estrella/ }));
}

describe('NavidadGift', () => {
  it('starts on globe showing "Para {to}"', () => {
    const { container } = render(<NavidadGift content={content()} photoUrls={urls} tier="free" />);
    expect(stage(container)).toBe('globe');
    expect(screen.getByText('Para Ana')).toBeTruthy();
  });

  it('tap on globe → tree with one ornament per memory', () => {
    const { container } = render(<NavidadGift content={content()} photoUrls={urls} tier="free" />);
    fireEvent.click(screen.getByRole('button', { name: /Para Ana/ }));
    expect(stage(container)).toBe('tree');
    expect(screen.getAllByRole('button', { name: /^Abrir recuerdo \d+$/ })).toHaveLength(3);
    expect(screen.getByText('0 de 3 recuerdos')).toBeTruthy();
  });

  it('opening an ornament shows its photo, caption and counter "1 de 3"', () => {
    render(<NavidadGift content={content()} photoUrls={urls} tier="free" />);
    fireEvent.click(screen.getByRole('button', { name: /Para Ana/ }));
    fireEvent.click(screen.getByRole('button', { name: 'Abrir recuerdo 1' }));
    const dialog = screen.getByRole('dialog');
    expect(dialog.textContent).toContain('Recuerdo número 1');
    expect(dialog.querySelector('img')!.getAttribute('src')).toBe('blob:0');
    expect(screen.getByText('1 de 3 recuerdos')).toBeTruthy();
  });

  it('star stays locked until every ornament was opened', () => {
    render(<NavidadGift content={content()} photoUrls={urls} tier="free" />);
    fireEvent.click(screen.getByRole('button', { name: /Para Ana/ }));
    expect(screen.queryByRole('button', { name: /Toca la estrella/ })).toBeNull();
  });

  it('star lights and letter appears after all ornaments opened', () => {
    const { container } = render(<NavidadGift content={content()} photoUrls={urls} tier="free" />);
    openAllAndReachLetter();
    expect(stage(container)).toBe('letter');
    expect(screen.getByText('Gracias por este año.')).toBeTruthy();
    expect(screen.getByText('Con cariño, Edgar')).toBeTruthy();
  });

  it('free tier renders Watermark with link and FreeFinale', () => {
    const { container } = render(<NavidadGift content={content()} photoUrls={urls} tier="free" shopUrl="https://shop.test/" />);
    openAllAndReachLetter();
    fireEvent.click(screen.getByRole('button', { name: 'Seguir' }));
    expect(stage(container)).toBe('finale');
    expect(screen.getByText('Feliz Navidad')).toBeTruthy();
    const link = screen.getByRole('link', { name: /Crea el tuyo/ });
    expect(link.getAttribute('href')).toBe('https://shop.test/');
  });

  it('premium tier renders finaleSlot and no Watermark', () => {
    const slot = vi.fn(() => <p>Final premium</p>);
    render(<NavidadGift content={content()} photoUrls={urls} tier="premium" finaleSlot={slot} />);
    openAllAndReachLetter();
    fireEvent.click(screen.getByRole('button', { name: 'Seguir' }));
    expect(screen.getByText('Final premium')).toBeTruthy();
    expect(screen.queryByText(/Hecho con BSCode/)).toBeNull();
  });

  it('renders English copy for locale en', () => {
    render(<NavidadGift content={{ ...content(), locale: 'en' }} photoUrls={urls} tier="free" />);
    expect(screen.getByText('For Ana')).toBeTruthy();
  });

  it('defaultContent is valid Spanish and English copy', () => {
    expect(defaultContent('es').memories).toHaveLength(3);
    expect(defaultContent('en').to).toBe('Ana');
    expect(defaultContent('en').letter).toMatch(/Merry Christmas/);
  });
});

describe('startSnow', () => {
  const fakeCanvas = () => {
    const ctx = { clearRect: vi.fn(), beginPath: vi.fn(), arc: vi.fn(), fill: vi.fn(), set fillStyle(_v: string) {}, set globalAlpha(_v: number) {} };
    return { width: 300, height: 300, getContext: () => ctx, ctx } as unknown as HTMLCanvasElement & { ctx: typeof ctx };
  };

  it('reduced motion draws one static frame and never animates', () => {
    const raf = vi.spyOn(globalThis, 'requestAnimationFrame');
    const canvas = fakeCanvas();
    const stop = startSnow(canvas, { reducedMotion: true });
    expect(raf).not.toHaveBeenCalled();
    expect(canvas.ctx.arc).toHaveBeenCalled();
    stop();
    raf.mockRestore();
  });

  it('normal motion animates with requestAnimationFrame and stop cancels it', () => {
    const raf = vi.spyOn(globalThis, 'requestAnimationFrame').mockImplementation(() => 1);
    const caf = vi.spyOn(globalThis, 'cancelAnimationFrame').mockImplementation(() => {});
    const stop = startSnow(fakeCanvas(), { reducedMotion: false });
    expect(raf).toHaveBeenCalled();
    stop();
    expect(caf).toHaveBeenCalledWith(1);
    raf.mockRestore();
    caf.mockRestore();
  });
});
