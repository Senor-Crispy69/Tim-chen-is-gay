import { useState } from 'react';
import { ArrowUpRight, Check, Copy } from 'lucide-react';
import { SOCIAL_LINKS } from '@/data/siteData';

export function InstagramIcon({ className = 'h-4 w-4' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.9"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <rect x="2.5" y="2.5" width="19" height="19" rx="5.5" />
      <circle cx="12" cy="12" r="4.3" />
      <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
    </svg>
  );
}

export function TikTokIcon({ className = 'h-4 w-4' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5.8 20.1a6.34 6.34 0 0 0 10.86-4.43V8.76a8.16 8.16 0 0 0 4.77 1.52V6.84a4.85 4.85 0 0 1-1.84-.15Z" />
    </svg>
  );
}

interface SocialPillProps {
  platform: 'instagram' | 'tiktok';
  compact?: boolean;
  className?: string;
}

export function SocialPill({ platform, compact = false, className = '' }: SocialPillProps) {
  const isIg = platform === 'instagram';
  const href = isIg ? SOCIAL_LINKS.instagram : SOCIAL_LINKS.tiktok;
  const handle = isIg ? SOCIAL_LINKS.instagramHandle : SOCIAL_LINKS.tiktokHandle;
  const label = isIg ? 'Instagram' : 'TikTok';

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Follow Tim Chen on ${label} (${handle})`}
      className={`group inline-flex items-center gap-2 rounded-full border border-[var(--border-hairline)] bg-[var(--bg-paper)]/85 font-mono-tech text-xs tracking-wide text-[var(--ink-primary)] transition-colors duration-200 hover:border-[var(--accent-amber)] hover:text-[var(--accent-amber)] ${
        compact ? 'px-2.5 py-1.5 text-[11px]' : 'px-4 py-2'
      } ${className}`}
    >
      {isIg ? (
        <InstagramIcon className={compact ? 'h-3.5 w-3.5' : 'h-4 w-4'} />
      ) : (
        <TikTokIcon className={compact ? 'h-3.5 w-3.5' : 'h-4 w-4'} />
      )}
      <span>{handle}</span>
      {!compact && (
        <ArrowUpRight className="h-3.5 w-3.5 opacity-60 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-100" />
      )}
    </a>
  );
}

export async function copyToClipboard(text: string): Promise<boolean> {
  if (typeof navigator !== 'undefined' && navigator.clipboard?.writeText) {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch {
      // Fallback below
    }
  }
  try {
    const textarea = document.createElement('textarea');
    textarea.value = text;
    textarea.setAttribute('readonly', '');
    textarea.style.position = 'fixed';
    textarea.style.left = '-9999px';
    document.body.appendChild(textarea);
    textarea.select();
    const ok = document.execCommand('copy');
    document.body.removeChild(textarea);
    return ok;
  } catch {
    return false;
  }
}

export function SocialFeatureCards({ className = '' }: { className?: string }) {
  const [copiedPlatform, setCopiedPlatform] = useState<'instagram' | 'tiktok' | null>(null);

  const cards = [
    {
      platform: 'instagram' as const,
      title: 'Instagram',
      handle: SOCIAL_LINKS.instagramHandle,
      href: SOCIAL_LINKS.instagram,
      subtitle: 'Primary DM booking & latest game-day drops',
      metric: 'Sports • Portraits • Reels',
      accentClass: 'group-hover:border-[#e8a838]/60',
    },
    {
      platform: 'tiktok' as const,
      title: 'TikTok',
      handle: SOCIAL_LINKS.tiktokHandle,
      href: SOCIAL_LINKS.tiktok,
      subtitle: 'Lightroom masking, color grading & breakdowns',
      metric: '2M+ Views • 400k+ Likes',
      accentClass: 'group-hover:border-[#e8a838]/60',
    },
  ];

  const handleCopy = async (platform: 'instagram' | 'tiktok', handle: string) => {
    const ok = await copyToClipboard(handle);
    if (ok) {
      setCopiedPlatform(platform);
      window.setTimeout(() => setCopiedPlatform(null), 1800);
    }
  };

  return (
    <div className={`grid gap-3 sm:grid-cols-2 ${className}`}>
      {cards.map((card) => {
        const isIg = card.platform === 'instagram';
        const isCopied = copiedPlatform === card.platform;
        return (
          <div
            key={card.platform}
            className={`group relative flex flex-col justify-between rounded-lg border border-[#f5f2eb]/12 bg-[#0d0d12]/90 p-4 transition-colors duration-200 hover:bg-[#13131b] ${card.accentClass}`}
          >
            <div className="flex items-start justify-between gap-2">
              <div className="flex items-center gap-2.5">
                <div className="flex h-9 w-9 items-center justify-center rounded-md border border-[#f5f2eb]/15 bg-[#181822] text-[#e8a838]">
                  {isIg ? (
                    <InstagramIcon className="h-4.5 w-4.5" />
                  ) : (
                    <TikTokIcon className="h-4.5 w-4.5" />
                  )}
                </div>
                <div>
                  <p className="font-mono-tech text-[10px] uppercase tracking-[0.18em] text-[#a1a6b3]">
                    {card.title}
                  </p>
                  <p className="font-mono-tech text-sm font-medium text-[#f5f2eb]">
                    {card.handle}
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => void handleCopy(card.platform, card.handle)}
                className="inline-flex h-7 w-7 items-center justify-center rounded border border-[#f5f2eb]/12 text-[#a1a6b3] transition-colors hover:border-[#e8a838]/50 hover:text-[#f5f2eb]"
                aria-label={`Copy ${card.title} handle ${card.handle}`}
                title="Copy handle"
              >
                {isCopied ? <Check className="h-3.5 w-3.5 text-[#e8a838]" /> : <Copy className="h-3.5 w-3.5" />}
              </button>
            </div>

            <p className="mt-3 text-xs leading-relaxed text-[#a1a6b3]">{card.subtitle}</p>

            <div className="mt-3 flex items-center justify-between border-t border-[#f5f2eb]/8 pt-2.5">
              <span className="font-mono-tech text-[10px] tracking-wide text-[#e8a838]">
                {card.metric}
              </span>
              <a
                href={card.href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 font-mono-tech text-[11px] font-medium text-[#f5f2eb] transition-colors hover:text-[#e8a838]"
              >
                Open
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>
        );
      })}
    </div>
  );
}
