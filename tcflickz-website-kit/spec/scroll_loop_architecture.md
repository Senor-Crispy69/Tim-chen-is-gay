# Scroll-Loop Animation Website Architecture — `tcflickz`

This blueprint maps Tim Chen's credentials and **101 scraped images** (`96` portrait, `5` landscape) into a high-impact **scroll-loop** portfolio experience.

## 1. Recommended Tech Stack
- **Framework:** Next.js (App Router) or Vite + React + TypeScript
- **Styling:** Tailwind CSS (Dark OLED canvas `#050505` / `#0A0A0A` so color-graded sports & cinematic photography pops)
- **Smooth Scroll:** `lenis` (for inertial scroll velocity)
- **Scroll Animations & Loops:** `gsap` + `ScrollTrigger` (velocity-reactive infinite marquee loops, pinned horizontal galleries, and scroll-scrubbed depth transitions)
- **Image Optimization:** Batch-convert `assets/gallery/` to `.webp` (e.g., `800px` wide for loop cards, `1800px` for lightbox) so loops stay locked at 60fps.

## 2. Section-by-Section Scroll-Loop Choreography

### Section 1: Hero — Velocity-Reactive Kinetic Loop + Brand Monolith
- **Visual:** Full-viewport dark stage featuring the `tcflickz` brand mark (`assets/brand/tcflickz_profile_logo.png`) and a subtle background infinite horizontal filmstrip loop of the **5 landscape frames** + select hero sports shots.
- **Scroll Interaction:** As the user scrolls, `Lenis` scroll velocity temporarily accelerates the horizontal filmstrip loop (`timeScale` boost via GSAP `ScrollTrigger.onUpdate`), then smoothly eases back to baseline speed.
- **Headline & CTAs:** `TCFLICKZ — TIM CHEN` | *Sports Photography • Cinematography • Color Grading* | Primary CTA: `Book a Shoot` + Secondary CTA: `Lightroom Presets ($10k+ Sold)`.

### Section 2: Credibility & Metrics Ticker (Infinite Marquee Loop)
- **Visual:** Dual-row opposing-direction typographic + badge marquee loop:
  - Row 1 (Left): `2M+ VIEWS • 400K+ LIKES • 6K+ FOLLOWERS • $10K+ PRESET REVENUE • 4TH PLACE FBLA NATIONALS •`
  - Row 2 (Right): `PCLSN PHOTOGRAPHER • NPPA MEMBER • DAVINCI RESOLVE • PREMIERE PRO • ADOBE LIGHTROOM •`
- **Scroll Interaction:** Direction flips subtly with scroll direction (scroll down = forward, scroll up = reverse).

### Section 3: The Infinite Scroll-Loop Gallery (Core Showpiece)
- **Asset Allocation:** Uses the **96 portrait photos** from `assets/gallery/` split into 3–4 vertical parallax columns (desktop) or 2 opposing horizontal ribbons (mobile).
- **Scroll-Loop Mechanic:**
  - **Infinite Seamless Loop:** Duplicate each column's DOM items (`2x`) and animate `yPercent` continuously with GSAP's `horizontalLoop` / vertical loop helper, modulated by scroll delta so scrolling drives the loop organically in either direction.
  - **Opposing Directions:** Columns 1 & 3 drift upward while Column 2 drifts downward on scroll.
  - **Click-to-Inspect:** Clicking any frame pauses the loop and opens a crisp high-res Lightbox with EXIF/category tag.

### Section 4: Film Production & Documentaries (Pinned Scroll-Scrubbed Reel)
- **Visual:** Pinned horizontal card track (`ScrollTrigger` `pin: true`, `scrub: 1`) showcasing all 4 productions:
  1. *“The Importance of Tourism”* — FBLA 2025 Digital Video Production (**4th Place Nationals**)
  2. *“Prevent Alzheimer's: It's In Your Hands”* — HOSA 2025 PSA Film
  3. *Suicide Prevention PSA*
  4. *Media Bias & Bipartisanship Documentary*
- **Interaction:** Each card slides across with subtle parallax scaling and role/award badges.

### Section 5: Credentials, Press & About Tim Chen
- **Visual:** Split sticky layout — portrait of Tim / featured sports frame pinned on the left while his timeline cards scroll on the right:
  - Freelance Photographer & Videographer (`Aug 2024 – Present`)
  - Content Creator (`Aug 2024 – Present`)
  - Film Production (`Mar 2025 – Present`)
  - Philadelphia Catholic League Sports Network (`Dec 2025 – Present`)
  - National Photographers Press Association Member (`Mar 2026 – Present`)

### Section 6: Adobe Lightroom Presets Spotlight
- **Visual:** Interactive before/after slider or color-grade preview highlighting his **$10k+ revenue** digital asset line, plus link to TikTok color-grading & masking tutorials (`@tcflickz`).

### Section 7: Contact & Booking ("Let's Begin Your Story Together")
- **Visual:** Minimal dark glassmorphic contact form preserving the exact Pixieset fields (`First Name`, `Last Name`, `Email`, `Message`) plus service selector (`Sports`, `Portraits / Headshots`, `Landscape / City`, `Videography / Film`, `Presets Inquiry`) and direct links to Instagram & TikTok.

## 3. Performance & Hardware Safeguards
- Use `transform: translate3d(...)` and `will-change: transform` exclusively for loop animations (never animate `top`/`left`).
- Virtualize or cap visible DOM loop batches (e.g., 12–18 images per active rail, cycling from the 101-image manifest) so older laptops don't choke on decoding 101 full-res JPEGs simultaneously.
- Respect `prefers-reduced-motion: reduce` by pausing autonomous loops and switching to a clean static masonry grid.
