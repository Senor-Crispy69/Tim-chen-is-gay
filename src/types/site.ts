export type MediaSection = 'brand' | 'contact' | 'gallery';
export type MediaOrientation = 'portrait' | 'landscape';

export interface MediaAsset {
  readonly index: number;
  readonly slug: string;
  readonly frameCode: string;
  readonly section: MediaSection;
  readonly orientation: MediaOrientation;
  readonly width: number;
  readonly height: number;
  readonly aspectRatio: number;
  readonly railSrc: string;
  readonly fullSrc: string;
  readonly blurDataUrl: string;
  readonly isHighResLandscape: boolean;
}

export interface BrandProfile {
  readonly name: string;
  readonly owner: string;
  readonly school: string;
  readonly location: string;
  readonly bio: string;
  readonly contactHeadline: string;
  readonly contactIntro: string;
  readonly copyright: string;
  readonly logoWebp: string;
  readonly logoPng: string;
}

export interface MetricItem {
  readonly label: string;
  readonly value: string;
  readonly detail: string;
}

export interface SocialLinks {
  readonly portfolioPixieset: string;
  readonly instagram: string;
  readonly instagramHandle: string;
  readonly tiktok: string;
  readonly tiktokHandle: string;
}

export interface FilmProject {
  readonly id: string;
  readonly sceneCode: string;
  readonly title: string;
  readonly event: string;
  readonly award: string | null;
  readonly summary: string;
  readonly tools: readonly string[];
  readonly coverIndex: number;
  readonly secondaryIndex: number;
  readonly tertiaryIndex: number;
}

export interface ExperienceEntry {
  readonly role: string;
  readonly organization: string;
  readonly type: string;
  readonly period: string;
  readonly duration: string;
  readonly description: string;
  readonly skills: readonly string[];
  readonly projects?: readonly {
    readonly title: string;
    readonly event: string;
    readonly award: string | null;
  }[];
}

export interface PresetSample {
  readonly id: string;
  readonly name: string;
  readonly subtitle: string;
  readonly description: string;
  readonly frameIndex: number;
  readonly rawFilter: string;
  readonly gradedFilter: string;
  readonly settings: readonly string[];
}
