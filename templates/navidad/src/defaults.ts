import { type GiftContent, type Locale, t } from '@bscode/engine';

/** Starter content for a new gift; every field is editable. */
export function defaultContent(locale: Locale): GiftContent {
  return {
    templateId: 'navidad',
    locale,
    to: t(locale, 'default.to'),
    from: t(locale, 'default.from'),
    memories: [
      { photoId: 'm1', caption: t(locale, 'default.caption1') },
      { photoId: 'm2', caption: t(locale, 'default.caption2') },
      { photoId: 'm3', caption: t(locale, 'default.caption3') },
    ],
    letter: t(locale, 'default.letter'),
    music: null,
  };
}

/** Premium-only starter values. */
export const defaultFinale = (locale: Locale) => ({
  question: t(locale, 'default.question'),
  yes: t(locale, 'default.yes'),
  yesAlt: t(locale, 'default.yesAlt'),
});
