import { type GiftContent, validateContent } from '@bscode/engine';
import { NavidadGift } from '@bscode/navidad';

/** Where the watermark points. Update when the hosted shop has its final address. */
export const SHOP_URL = 'https://github.com/benedetto597/bscode-gift-kit';

/** Renders a self-hosted gift from gift.json and files in photos/. Free tier only, nothing is encrypted. */
export function KitApp({ gift, photosBase = './photos/' }: { gift: GiftContent; photosBase?: string }) {
  const check = validateContent(gift, 'free');
  if (!check.ok) {
    return (
      <main style={{ padding: 24, fontFamily: 'system-ui', color: '#8e1c30' }}>
        <h1>gift.json has errors</h1>
        <ul>
          {check.errors.map((e) => (
            <li key={e.field}>
              {e.field}: {e.code}
            </li>
          ))}
        </ul>
      </main>
    );
  }
  const photoUrls = Object.fromEntries(gift.memories.map((m) => [m.photoId, photosBase + encodeURIComponent(m.photoId)]));
  return <NavidadGift content={gift} photoUrls={photoUrls} tier="free" shopUrl={SHOP_URL} />;
}
