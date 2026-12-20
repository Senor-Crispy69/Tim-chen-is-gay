import rawSiteData from '../../tcflickz-website-kit/spec/site_data.json';
import { GENERATED_MEDIA_MANIFEST } from './mediaManifest.generated';
import type {
  BrandProfile,
  ExperienceEntry,
  FilmProject,
  MediaAsset,
  MetricItem,
  PresetSample,
  SocialLinks,
} from '@/types/site';

const assetByIndex = new Map<number, MediaAsset>(
  GENERATED_MEDIA_MANIFEST.map((asset) => [asset.index, asset])
);

export function getAssetByIndex(index: number): MediaAsset {
  const found = assetByIndex.get(index);
  if (found) return found;
  const fallback = ALL_PORTFOLIO_FRAMES[0] ?? GENERATED_MEDIA_MANIFEST[0];
  if (!fallback) {
    throw new Error(`Media manifest is empty; could not resolve asset index ${index}.`);
  }
  return fallback;
}

export const BRAND_DATA: BrandProfile = {
  name: rawSiteData.brand.name,
  owner: rawSiteData.brand.owner,
  school: rawSiteData.brand.school,
  location: rawSiteData.brand.location,
  bio: rawSiteData.brand.bio,
  contactHeadline: rawSiteData.brand.contact_headline,
  contactIntro: rawSiteData.brand.contact_intro,
  copyright: rawSiteData.brand.copyright,
  logoWebp: '/media/brand/tcflickz-logo.webp',
  logoPng: '/media/brand/tcflickz-logo.png',
};

export const METRICS_DATA: readonly MetricItem[] = rawSiteData.metrics;

export const SOCIAL_LINKS: SocialLinks = {
  portfolioPixieset: rawSiteData.socials.portfolio_pixieset,
  instagram: rawSiteData.socials.instagram,
  instagramHandle: rawSiteData.socials.instagram_handle,
  tiktok: rawSiteData.socials.tiktok,
  tiktokHandle: rawSiteData.socials.tiktok_handle,
};

export const SERVICES_LIST: readonly string[] = rawSiteData.services;
export const SKILLS_LIST: readonly string[] = rawSiteData.skills;
export const EXPERIENCE_LIST: readonly ExperienceEntry[] = rawSiteData.experience;

export const ALL_PORTFOLIO_FRAMES: readonly MediaAsset[] = GENERATED_MEDIA_MANIFEST.filter(
  (asset) => asset.section !== 'brand'
);

export const PORTRAIT_FRAMES: readonly MediaAsset[] = ALL_PORTFOLIO_FRAMES.filter(
  (asset) => asset.orientation === 'portrait'
);

export const LANDSCAPE_FRAMES: readonly MediaAsset[] = ALL_PORTFOLIO_FRAMES.filter(
  (asset) => asset.orientation === 'landscape'
);

export const HIGH_RES_LANDSCAPES: readonly MediaAsset[] = LANDSCAPE_FRAMES.filter(
  (asset) => asset.isHighResLandscape
);

export const TIM_PORTRAITS = {
  sidelineCollage: getAssetByIndex(37),
  stadiumSunset: getAssetByIndex(18),
  vintageAccent: getAssetByIndex(98),
} as const;

export const HERO_COLLAGE_FRAMES = {
  centerFeature: getAssetByIndex(17),
  leftTop: getAssetByIndex(2),
  leftBottom: getAssetByIndex(3),
  rightTop: getAssetByIndex(91),
  rightBottom: getAssetByIndex(23),
} as const;

export const HERO_WALL_PRINTS: readonly MediaAsset[] = [
  2, 17, 91, 23, 3, 5, 6, 14, 25, 31, 41, 53,
].map(getAssetByIndex);

export const HERO_FILMSTRIP_FRAMES: readonly MediaAsset[] = [
  17, 2, 91, 23, 5, 31, 41, 61, 73, 86, 8, 19, 35, 52,
].map(getAssetByIndex);

export const TICKER_THUMB_FRAMES: readonly MediaAsset[] = [
  10, 20, 30, 40, 50, 60, 70, 80,
].map(getAssetByIndex);

export const FEATURED_SPREAD_FRAMES: readonly MediaAsset[] = [
  4, 7, 8, 9, 10, 11, 12, 13, 15, 16, 19, 20, 22, 24, 26, 27,
].map(getAssetByIndex);

// 4 balanced columns × 11 frames = 44 active kinetic loop frames
export const SCROLL_RAIL_COLUMNS_4: readonly [
  readonly MediaAsset[],
  readonly MediaAsset[],
  readonly MediaAsset[],
  readonly MediaAsset[],
] = [
  [28, 32, 36, 40, 44, 48, 52, 56, 60, 64, 68].map(getAssetByIndex),
  [29, 33, 38, 41, 45, 49, 53, 57, 61, 65, 69].map(getAssetByIndex),
  [30, 34, 39, 42, 46, 50, 54, 58, 62, 66, 70].map(getAssetByIndex),
  [31, 35, 43, 47, 51, 55, 59, 63, 67, 71, 72].map(getAssetByIndex),
];

export const ABOUT_COLLAGE_FRAMES: readonly MediaAsset[] = [
  37, 18, 98, 32, 46, 61, 83,
].map(getAssetByIndex);

export const CLOSING_COLLAGE_FRAMES: readonly MediaAsset[] = [
  18, 91, 2, 23, 75, 82, 88, 92, 100,
].map(getAssetByIndex);

// NOTE: coverIndex / secondaryIndex / tertiaryIndex below are temporary placeholder
// pairings from the general scraped gallery until actual film stills are provided.
export const FILM_PROJECTS: readonly FilmProject[] = [
  {
    id: 'fbla-tourism',
    sceneCode: 'SCENE 01',
    title: 'The Importance of Tourism',
    event: 'FBLA 2025 Digital Video Production',
    award: '4th Place Nationals',
    summary:
      'National award-winning narrative production exploring regional tourism impact through deliberate pacing, location sound, and cinema-grade color work.',
    tools: ['DaVinci Resolve', 'Adobe Premiere Pro', 'Cinematography'],
    coverIndex: 91,
    secondaryIndex: 2,
    tertiaryIndex: 29,
  },
  {
    id: 'hosa-alzheimers',
    sceneCode: 'SCENE 02',
    title: "Prevent Alzheimer's: It's In Your Hands",
    event: 'HOSA 2025 PSA Film',
    award: null,
    summary:
      'Emotion-led public service announcement crafted with intimate framing, warm tonal separation, and clear preventative storytelling.',
    tools: ['Direction', 'Color Grading', 'Premiere Pro'],
    coverIndex: 17,
    secondaryIndex: 18,
    tertiaryIndex: 34,
  },
  {
    id: 'suicide-prevention-psa',
    sceneCode: 'SCENE 03',
    title: 'Suicide Prevention PSA',
    event: 'PSA Film',
    award: null,
    summary:
      'High-empathy awareness film balancing restrained visual rhythm, shadowed lighting ratios, and grounded dialogue delivery.',
    tools: ['Cinematography', 'Sound Design', 'DaVinci Resolve'],
    coverIndex: 14,
    secondaryIndex: 31,
    tertiaryIndex: 51,
  },
  {
    id: 'media-bias-doc',
    sceneCode: 'SCENE 04',
    title: 'Media Bias & Bipartisanship Documentary',
    event: 'Documentary',
    award: null,
    summary:
      'Short-form documentary production examining modern information ecosystems, interview framing, and visual editorial balance.',
    tools: ['Documentary Production', 'Lighting', 'Editing'],
    coverIndex: 37,
    secondaryIndex: 47,
    tertiaryIndex: 64,
  },
];

export const PRESET_SAMPLES: readonly PresetSample[] = [
  {
    id: 'stadium-tungsten',
    name: 'Stadium Tungsten',
    subtitle: 'Hardwood & Night Field',
    description:
      'Deep obsidian shadows, crisp highlight roll-off, and warm skin separation tuned for harsh gym fluorescents and stadium rigs.',
    frameIndex: 17,
    rawFilter: 'saturate(0.45) contrast(0.84) brightness(0.96) sepia(0.08)',
    gradedFilter: 'saturate(1.16) contrast(1.12) brightness(1.02)',
    settings: ['Shadows -28', 'Highlights -46'],
  },
  {
    id: 'metro-chrome',
    name: 'Philly Street Chrome',
    subtitle: 'Editorial Color',
    description:
      'Rich midtones, subtle analog warmth, and controlled luminance built for SEPTA platforms, portraits, and dusk city frames.',
    frameIndex: 2,
    rawFilter: 'saturate(0.42) contrast(0.86) brightness(0.98) grayscale(0.18)',
    gradedFilter: 'saturate(1.18) contrast(1.1) brightness(1.03)',
    settings: ['Split Tone Warm', 'Texture +14'],
  },
  {
    id: 'golden-halation',
    name: 'Golden Halation',
    subtitle: 'Backlight Bloom',
    description:
      'Silky highlight bloom, amber flare preservation, and filmic contrast designed for backlit portraits and golden-hour scenes.',
    frameIndex: 91,
    rawFilter: 'saturate(0.38) contrast(0.82) brightness(0.94) sepia(0.1)',
    gradedFilter: 'saturate(1.22) contrast(1.08) brightness(1.04)',
    settings: ['Dehaze -12', 'Radial Glow'],
  },
  {
    id: 'friday-lights',
    name: 'Friday Lights',
    subtitle: 'High-Action Turf',
    description:
      'Punchy turf greens, sharp jersey separation, and glare-tamed stadium halation under heavy night lights.',
    frameIndex: 23,
    rawFilter: 'saturate(0.48) contrast(0.85) brightness(0.95) sepia(0.05)',
    gradedFilter: 'saturate(1.19) contrast(1.14) brightness(1.03)',
    settings: ['Clarity +18', 'Blacks -22'],
  },
  {
    id: 'court-contrast',
    name: 'Court Contrast',
    subtitle: 'Sideline Documentary',
    description:
      'Clean whites with compressed highlights and warm hardwood bounce for fast sideline reactions.',
    frameIndex: 31,
    rawFilter: 'saturate(0.4) contrast(0.82) brightness(0.97) grayscale(0.12)',
    gradedFilter: 'saturate(1.14) contrast(1.11) brightness(1.02)',
    settings: ['White -18', 'Temp +6'],
  },
  {
    id: 'film-noir-fade',
    name: 'Archive Matte',
    subtitle: 'Lifted Shadows',
    description:
      'Soft matte shadows and subtle analog grain for editorial portrait sequences and quiet interludes.',
    frameIndex: 53,
    rawFilter: 'saturate(0.36) contrast(0.8) brightness(0.96) sepia(0.12)',
    gradedFilter: 'saturate(1.12) contrast(1.09) brightness(1.03)',
    settings: ['Curve Lift', 'Grain 26'],
  },
];

export const MARQUEE_TOKENS: readonly string[] = [
  '2M+ VIEWS',
  '400k+ LIKES',
  '6k+ FOLLOWERS',
  '$10k+ PRESETS',
  '4th Place FBLA NATIONALS',
  '2 yrs 5 mos',
  'PCLSN',
  'NPPA',
  '@TCFLICKZ',
  '@tcflickz',
];
