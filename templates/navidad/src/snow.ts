interface Flake {
  x: number;
  y: number;
  r: number;
  speed: number;
  drift: number;
  alpha: number;
}

const makeFlakes = (w: number, h: number, n: number): Flake[] =>
  Array.from({ length: n }, () => ({
    x: Math.random() * w,
    y: Math.random() * h,
    r: 0.8 + Math.random() * 2.2,
    speed: 0.25 + Math.random() * 0.8,
    drift: (Math.random() - 0.5) * 0.4,
    alpha: 0.5 + Math.random() * 0.5,
  }));

/** Draws falling snow on a canvas. Reduced motion draws a single still frame. Returns a stop function. */
export function startSnow(canvas: HTMLCanvasElement, opts: { reducedMotion: boolean; density?: number; burst?: boolean }): () => void {
  const ctx = canvas.getContext('2d');
  if (!ctx) return () => {};
  const { width: w, height: h } = canvas;
  const flakes = makeFlakes(w, h, opts.density ?? 70);
  let boost = opts.burst ? 6 : 1;

  const draw = () => {
    ctx.clearRect(0, 0, w, h);
    ctx.fillStyle = '#F4FAF9';
    for (const f of flakes) {
      ctx.globalAlpha = f.alpha;
      ctx.beginPath();
      ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.globalAlpha = 1;
  };

  if (opts.reducedMotion) {
    draw();
    return () => {};
  }

  let frame = 0;
  const tick = () => {
    for (const f of flakes) {
      f.y += f.speed * boost;
      f.x += f.drift * boost + Math.sin((f.y + f.r * 40) / 30) * 0.2;
      if (f.y > h + 4) {
        f.y = -4;
        f.x = Math.random() * w;
      }
      if (f.x < -4) f.x = w + 4;
      if (f.x > w + 4) f.x = -4;
    }
    boost = Math.max(1, boost * 0.97);
    draw();
    frame = requestAnimationFrame(tick);
  };
  frame = requestAnimationFrame(tick);
  return () => cancelAnimationFrame(frame);
}

export const prefersReducedMotion = (): boolean =>
  typeof matchMedia === 'function' && matchMedia('(prefers-reduced-motion: reduce)').matches;

type MotionCtor = typeof DeviceMotionEvent & { requestPermission?: () => Promise<'granted' | 'denied'> };

/**
 * Calls onShake when the phone is shaken (two strong jolts within 800 ms).
 * On iOS it must be called from a tap so the permission prompt is allowed. Resolves to a no-op when unsupported.
 */
export async function listenShake(onShake: () => void): Promise<() => void> {
  if (typeof window === 'undefined' || typeof DeviceMotionEvent === 'undefined') return () => {};
  const ctor = DeviceMotionEvent as MotionCtor;
  if (typeof ctor.requestPermission === 'function') {
    try {
      if ((await ctor.requestPermission()) !== 'granted') return () => {};
    } catch {
      return () => {};
    }
  }
  let lastJolt = 0;
  const handler = (e: DeviceMotionEvent) => {
    const a = e.accelerationIncludingGravity ?? e.acceleration;
    if (!a) return;
    const magnitude = Math.hypot(a.x ?? 0, a.y ?? 0, a.z ?? 0);
    if (magnitude < 15 + (e.acceleration ? 0 : 9.8)) return;
    const now = Date.now();
    if (now - lastJolt < 800) {
      lastJolt = 0;
      onShake();
    } else lastJolt = now;
  };
  window.addEventListener('devicemotion', handler);
  return () => window.removeEventListener('devicemotion', handler);
}
