import { type Locale, t } from '@bscode/engine';
import { useEffect, useRef } from 'preact/hooks';
import { listenShake, prefersReducedMotion, startSnow } from './snow';

export function SnowGlobe({ to, locale, onOpen }: { to: string; locale: Locale; onOpen: () => void }) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const canShakeWithoutPrompt =
    typeof DeviceMotionEvent !== 'undefined' &&
    typeof (DeviceMotionEvent as unknown as { requestPermission?: unknown }).requestPermission !== 'function';

  useEffect(() => {
    const c = canvas.current;
    const stop = c ? startSnow(c, { reducedMotion: prefersReducedMotion(), density: 55 }) : () => {};
    let unshake: () => void = () => {};
    if (canShakeWithoutPrompt) void listenShake(onOpen).then((u) => (unshake = u));
    return () => {
      stop();
      unshake();
    };
  }, []);

  return (
    <section class="nv-globe-stage">
      <button type="button" class="nv-globe" onClick={onOpen}>
        <span class="nv-globe-glass">
          <canvas ref={canvas} width={260} height={260} class="nv-globe-snow" aria-hidden="true" />
          <span class="nv-globe-to">{t(locale, 'globe.to', { to })}</span>
          <span class="nv-globe-shine" aria-hidden="true" />
        </span>
        <span class="nv-globe-base" aria-hidden="true" />
      </button>
      <p class="nv-hint">{t(locale, canShakeWithoutPrompt ? 'globe.hintShake' : 'globe.hint')}</p>
    </section>
  );
}
