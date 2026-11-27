import { type Locale, t } from '@bscode/engine';
import { ORNAMENT_COLORS, StarArt, TreeArt, pickSlots } from './art/Tree';

interface TreeProps {
  locale: Locale;
  total: number;
  opened: Set<number>;
  onOpen: (idx: number) => void;
  onStar: () => void;
}

export function Tree({ locale, total, opened, onOpen, onStar }: TreeProps) {
  const slots = pickSlots(total);
  const allOpened = opened.size >= total;
  return (
    <section class="nv-tree-stage">
      <div class="nv-tree">
        {allOpened ? (
          <button type="button" class="nv-star is-ready" onClick={onStar} aria-label={t(locale, 'tree.starReady')}>
            <StarArt lit />
          </button>
        ) : (
          <span class="nv-star">
            <StarArt lit={false} />
          </span>
        )}
        <TreeArt />
        {slots.map((slot, i) => (
          <button
            key={i}
            type="button"
            class={`nv-ornament${opened.has(i) ? ' is-opened' : ''}`}
            style={{ left: `${slot.x}%`, top: `${slot.y}%`, '--nv-ornament': ORNAMENT_COLORS[i % ORNAMENT_COLORS.length] }}
            aria-label={t(locale, 'tree.openMemory', { n: i + 1 })}
            onClick={() => onOpen(i)}
          >
            <span class="nv-ornament-cap" aria-hidden="true" />
          </button>
        ))}
      </div>
      <p class="nv-counter" aria-live="polite">
        {t(locale, 'tree.counter', { opened: opened.size, total })}
      </p>
      <p class="nv-hint">{allOpened ? t(locale, 'tree.starReady') : t(locale, 'tree.hint')}</p>
    </section>
  );
}
