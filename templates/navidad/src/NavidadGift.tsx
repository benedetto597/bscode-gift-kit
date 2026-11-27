import { type GiftContent, TIER_LIMITS, type Tier } from '@bscode/engine';
import type { ComponentChildren, VNode } from 'preact';
import { useState } from 'preact/hooks';
import { FreeFinale, Letter, Watermark } from './Letter';
import { PolaroidModal } from './PolaroidModal';
import { SnowGlobe } from './SnowGlobe';
import { Tree } from './Tree';

export type Stage = 'globe' | 'tree' | 'letter' | 'finale';

export interface NavidadGiftProps {
  content: GiftContent;
  photoUrls: Record<string, string>;
  tier: Tier;
  /** Premium ending (rendered instead of the free one). */
  finaleSlot?: (p: { content: GiftContent; onReplay: () => void }) => VNode | null;
  /** Music control, shown in the corner on every stage. */
  musicSlot?: ComponentChildren;
  /** Where the watermark links to. */
  shopUrl?: string;
  /** Editor preview: start on a given stage. */
  initialStage?: Stage;
  preview?: boolean;
}

export function NavidadGift({ content, photoUrls, tier, finaleSlot, musicSlot, shopUrl = '/', initialStage = 'globe', preview }: NavidadGiftProps) {
  const [stage, setStage] = useState<Stage>(initialStage);
  const [opened, setOpened] = useState<Set<number>>(new Set());
  const [active, setActive] = useState<number | null>(null);
  const { locale, memories } = content;
  const total = memories.length;

  const open = (i: number) => {
    setActive(i);
    setOpened((prev) => new Set(prev).add(i));
  };
  const nextUnopened = (from: number) => {
    for (let k = 1; k <= total; k++) {
      const i = (from + k) % total;
      if (!opened.has(i)) return i;
    }
    return null;
  };
  const replay = () => {
    setOpened(new Set());
    setActive(null);
    setStage('globe');
  };

  const memory = active !== null ? memories[active] : undefined;
  const next = active !== null ? nextUnopened(active) : null;

  return (
    <div class={`nv-root${preview ? ' is-preview' : ''}`} data-stage={stage} lang={locale}>
      {musicSlot && <div class="nv-music">{musicSlot}</div>}
      {stage === 'globe' && <SnowGlobe to={content.to} locale={locale} onOpen={() => setStage('tree')} />}
      {stage === 'tree' && <Tree locale={locale} total={total} opened={opened} onOpen={open} onStar={() => setStage('letter')} />}
      {stage === 'letter' && <Letter locale={locale} to={content.to} from={content.from} letter={content.letter} onContinue={() => setStage('finale')} />}
      {stage === 'finale' &&
        (tier === 'premium' && finaleSlot ? finaleSlot({ content, onReplay: replay }) : <FreeFinale locale={locale} onReplay={replay} />)}
      {stage === 'tree' && memory && active !== null && (
        <PolaroidModal
          locale={locale}
          index={active}
          photoUrl={photoUrls[memory.photoId]}
          caption={memory.caption}
          hasNext={next !== null}
          onClose={() => setActive(null)}
          onNext={() => next !== null && open(next)}
        />
      )}
      {TIER_LIMITS[tier].watermark && <Watermark locale={locale} shopUrl={shopUrl} />}
    </div>
  );
}
