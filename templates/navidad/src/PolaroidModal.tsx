import { type Locale, t } from '@bscode/engine';
import { useEffect, useRef } from 'preact/hooks';

interface Props {
  locale: Locale;
  index: number;
  photoUrl?: string;
  caption: string;
  hasNext: boolean;
  onClose: () => void;
  onNext: () => void;
}

export function PolaroidModal({ locale, index, photoUrl, caption, hasNext, onClose, onNext }: Props) {
  const closeRef = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [index]);

  return (
    <div class="nv-modal-backdrop" onClick={(e) => e.target === e.currentTarget && onClose()}>
      <div class="nv-polaroid" role="dialog" aria-modal="true" aria-label={caption || t(locale, 'tree.openMemory', { n: index + 1 })}>
        <div class="nv-polaroid-photo">{photoUrl ? <img src={photoUrl} alt="" /> : <span class="nv-photo-empty" />}</div>
        <p class="nv-polaroid-caption">{caption}</p>
        <div class="nv-polaroid-actions">
          <button ref={closeRef} type="button" class="nv-btn nv-btn-quiet" onClick={onClose}>
            {t(locale, 'memory.close')}
          </button>
          {hasNext && (
            <button type="button" class="nv-btn" onClick={onNext}>
              {t(locale, 'memory.next')}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
