export type Tier = 'free' | 'premium';
export type Locale = 'es' | 'en';

export interface TierLimits {
  maxPhotos: number;
  lifetimeDays: number;
  editHours: number;
  music: boolean;
  customFinale: boolean;
  watermark: boolean;
}

export const TIER_LIMITS: Record<Tier, TierLimits> = {
  free: { maxPhotos: 3, lifetimeDays: 30, editHours: 24, music: false, customFinale: false, watermark: true },
  premium: { maxPhotos: 12, lifetimeDays: 365, editHours: 168, music: true, customFinale: true, watermark: false },
};

export const TEXT_LIMITS = { name: 40, caption: 120, letter: 600, question: 120, button: 30 } as const;
export const PHOTO_MAX_BYTES = 409_600;
export const CONTENT_MAX_BYTES = 16_384;
