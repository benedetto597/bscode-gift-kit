/** Original layered fir tree with a paper-cut feel. viewBox 0 0 300 400. */
export function TreeArt() {
  return (
    <svg class="nv-tree-art" viewBox="0 0 300 400" aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id="nv-needles" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stop-color="#2E6B4F" />
          <stop offset="1" stop-color="#174A37" />
        </linearGradient>
      </defs>
      <rect x="136" y="336" width="28" height="44" rx="4" fill="#6B4A32" />
      <path d="M150 230 L270 345 Q150 365 30 345 Z" fill="url(#nv-needles)" />
      <path d="M150 165 L245 270 Q150 290 55 270 Z" fill="url(#nv-needles)" />
      <path d="M150 100 L220 195 Q150 213 80 195 Z" fill="url(#nv-needles)" />
      <path d="M150 42 L195 120 Q150 134 105 120 Z" fill="url(#nv-needles)" />
      <g fill="none" stroke="#C9A45C" stroke-width="2" stroke-linecap="round" stroke-dasharray="1 7" opacity="0.9">
        <path d="M112 118 Q150 140 192 112" />
        <path d="M88 190 Q150 222 214 186" />
        <path d="M64 262 Q150 300 238 260" />
        <path d="M42 338 Q150 378 260 336" />
      </g>
    </svg>
  );
}

/** Five-point star; `lit` turns on the glow. */
export function StarArt({ lit }: { lit: boolean }) {
  return (
    <svg class={`nv-star-art${lit ? ' is-lit' : ''}`} viewBox="0 0 48 48" aria-hidden="true" focusable="false">
      <path
        d="M24 3 L29.6 17.3 L45 18 L33 27.8 L37 42.6 L24 34.2 L11 42.6 L15 27.8 L3 18 L18.4 17.3 Z"
        fill={lit ? '#E9C877' : '#7C6A43'}
        stroke="#C9A45C"
        stroke-width="1.5"
        stroke-linejoin="round"
      />
    </svg>
  );
}

/** Slots (in % of the tree box) where ornaments hang, ordered top to bottom. */
export const ORNAMENT_SLOTS: { x: number; y: number }[] = [
  { x: 50, y: 24 },
  { x: 40, y: 37 },
  { x: 61, y: 39 },
  { x: 31, y: 52 },
  { x: 51, y: 55 },
  { x: 70, y: 51 },
  { x: 22, y: 70 },
  { x: 42, y: 73 },
  { x: 62, y: 72 },
  { x: 80, y: 68 },
  { x: 33, y: 85 },
  { x: 68, y: 86 },
];

/** Picks `n` slots spread over the whole tree. */
export function pickSlots(n: number) {
  if (n >= ORNAMENT_SLOTS.length) return ORNAMENT_SLOTS;
  if (n === 1) return [ORNAMENT_SLOTS[4]!];
  return Array.from({ length: n }, (_, i) => ORNAMENT_SLOTS[Math.round((i * (ORNAMENT_SLOTS.length - 1)) / (n - 1))]!);
}

export const ORNAMENT_COLORS = ['#B3263E', '#C9A45C', '#DCEBEA', '#8E1C30', '#E3B8A0'];
