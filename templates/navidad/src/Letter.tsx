import { type Locale, t } from '@bscode/engine';

export function Letter({ locale, to, from, letter, onContinue }: { locale: Locale; to: string; from: string; letter: string; onContinue: () => void }) {
  return (
    <section class="nv-letter-stage">
      <article class="nv-letter">
        <h2 class="nv-letter-to">{t(locale, 'globe.to', { to })}</h2>
        <p class="nv-letter-body">{letter}</p>
        {from && <p class="nv-letter-sign">{t(locale, 'letter.signature', { from })}</p>}
      </article>
      <button type="button" class="nv-btn" onClick={onContinue}>
        {t(locale, 'letter.continue')}
      </button>
    </section>
  );
}

export function FreeFinale({ locale, onReplay }: { locale: Locale; onReplay: () => void }) {
  return (
    <section class="nv-finale-stage">
      <h2 class="nv-finale-title">{t(locale, 'finale.free')}</h2>
      <p class="nv-finale-sub">{t(locale, 'finale.freeSub')}</p>
      <button type="button" class="nv-btn nv-btn-quiet" onClick={onReplay}>
        {t(locale, 'finale.replay')}
      </button>
    </section>
  );
}

export function Watermark({ locale, shopUrl }: { locale: Locale; shopUrl: string }) {
  return (
    <a class="nv-watermark" href={shopUrl} target="_blank" rel="noopener">
      <span>{t(locale, 'watermark.label')}</span>
      <strong>{t(locale, 'watermark.cta')}</strong>
    </a>
  );
}
