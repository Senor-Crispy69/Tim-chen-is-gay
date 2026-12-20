import { describe, expect, it, vi, beforeEach } from 'vitest';
import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import App from '@/App';
import { ALL_PORTFOLIO_FRAMES } from '@/data/siteData';

describe('tcflickz dual-mode photo exhibition portfolio', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    window.history.replaceState({}, '', '/');
    document.documentElement.dataset.theme = 'dark';
    window.matchMedia = vi.fn().mockImplementation((query: string) => ({
      matches: false,
      media: query,
      onchange: null,
      addListener: vi.fn(),
      removeListener: vi.fn(),
      addEventListener: vi.fn(),
      removeEventListener: vi.fn(),
      dispatchEvent: vi.fn(),
    }));
  });

  it('opens with the 50/50 Dark & Light split chooser reading "Choose your viewing experience"', async () => {
    render(<App />);
    expect(screen.getByText(/Choose your viewing experience/i)).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /Choose Dark viewing experience/i })).toBeInTheDocument();
    const lightBtn = screen.getByRole('button', { name: /Choose Light viewing experience/i });
    expect(lightBtn).toBeInTheDocument();

    fireEvent.click(lightBtn);
    expect(document.documentElement.dataset.theme).toBe('light');

    const logos = screen.getAllByAltText('tcflickz TC monogram logo');
    expect(logos.some((img) => img.className.includes('brightness-0'))).toBe(true);

    // Header theme toggle flips cleanly back to dark mode
    const toggleBtn = screen.getByRole('button', { name: /Switch to dark mode/i });
    fireEvent.click(toggleBtn);
    await waitFor(() => {
      expect(document.documentElement.dataset.theme).toBe('dark');
    });
  });

  it('renders the transparent TC monogram logo across navbar, hero, closing wall, and footer', () => {
    window.history.replaceState({}, '', '/?theme=dark');
    render(<App />);
    const logos = screen.getAllByAltText('tcflickz TC monogram logo');
    expect(logos.length).toBeGreaterThanOrEqual(4);
    logos.forEach((img) => {
      expect(img.getAttribute('src')).toBe('/media/brand/tcflickz-logo.png');
    });
  });

  it('renders clickable @TCFLICKZ Instagram and @tcflickz TikTok links', () => {
    window.history.replaceState({}, '', '/?theme=dark');
    render(<App />);
    const igLinks = screen.getAllByRole('link', { name: /Instagram.*@TCFLICKZ/i });
    const ttLinks = screen.getAllByRole('link', { name: /TikTok.*@tcflickz/i });

    expect(igLinks.length).toBeGreaterThanOrEqual(4);
    expect(ttLinks.length).toBeGreaterThanOrEqual(4);

    igLinks.forEach((el) => {
      expect(el.getAttribute('href')).toBe('https://www.instagram.com/tcflickz');
    });
    ttLinks.forEach((el) => {
      expect(el.getAttribute('href')).toBe('https://www.tiktok.com/@tcflickz');
    });
  });

  it('displays credential tokens, all 4 film titles, and all 5 role names without text boxes', () => {
    window.history.replaceState({}, '', '/?theme=dark');
    render(<App />);
    for (const token of [/2M\+/i, /400k\+/i, /6k\+/i, /\$10k\+/i, /4th Place/i, /2 yrs 5 mos/i]) {
      expect(screen.getAllByText(token).length).toBeGreaterThanOrEqual(1);
    }

    for (const filmTitle of [
      'The Importance of Tourism',
      "Prevent Alzheimer's: It's In Your Hands",
      'Suicide Prevention PSA',
      'Media Bias & Bipartisanship Documentary',
    ]) {
      expect(screen.getAllByText(new RegExp(filmTitle, 'i')).length).toBeGreaterThanOrEqual(1);
    }

    for (const role of [
      'Photographer & Videographer',
      'Content Creator',
      'Film Production',
      'Philadelphia Catholic League Sports Network Photographer',
      'National Photographers Press Association',
    ]) {
      expect(screen.getAllByText(new RegExp(role, 'i')).length).toBeGreaterThanOrEqual(1);
    }
  });

  it('packs all 100 portfolio frames directly in the contact sheet and restores scroll on lightbox close', () => {
    window.history.replaceState({}, '', '/?theme=dark');
    expect(ALL_PORTFOLIO_FRAMES).toHaveLength(100);
    render(<App />);

    const frameBtns = screen.getAllByRole('button', { name: /Open FRM \/\/ 002/i });
    const frameBtn = frameBtns[frameBtns.length - 1];
    expect(frameBtn).toBeDefined();
    fireEvent.click(frameBtn!);

    expect(screen.getByRole('dialog', { name: /Lightbox view of FRM \/\/ 002/i })).toBeInTheDocument();
    expect(document.body.style.overflow).toBe('hidden');

    fireEvent.click(screen.getByRole('button', { name: /Next frame/i }));
    expect(screen.getByRole('dialog', { name: /Lightbox view of FRM \/\/ 003/i })).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: /Close lightbox/i }));
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
    expect(document.body.style.overflow).toBe('');
  });

  it('has zero conversion forms, inputs, or booking CTAs and is densely packed with photos', () => {
    window.history.replaceState({}, '', '/?theme=light');
    const { container } = render(<App />);

    expect(document.documentElement.dataset.theme).toBe('light');
    expect(container.querySelectorAll('form, input, textarea').length).toBe(0);
    expect(screen.queryByRole('button', { name: /^Book$/i })).not.toBeInTheDocument();
    expect(screen.queryByRole('button', { name: /Start a Shoot Brief/i })).not.toBeInTheDocument();
    expect(screen.queryByRole('button', { name: /Inquire About Presets/i })).not.toBeInTheDocument();
    expect(container.querySelectorAll('img').length).toBeGreaterThan(120);
  });

  it('renders cleanly when prefers-reduced-motion is enabled', () => {
    window.history.replaceState({}, '', '/?theme=dark');
    window.matchMedia = vi.fn().mockImplementation((query: string) => ({
      matches: query.includes('prefers-reduced-motion'),
      media: query,
      onchange: null,
      addListener: vi.fn(),
      removeListener: vi.fn(),
      addEventListener: vi.fn(),
      removeEventListener: vi.fn(),
      dispatchEvent: vi.fn(),
    }));

    expect(() => render(<App />)).not.toThrow();
    expect(screen.getByRole('heading', { level: 1, name: /tcflickz/i })).toBeInTheDocument();
  });
});
