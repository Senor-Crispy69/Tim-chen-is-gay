# tcflickz — Website Asset & Credential Kit (Scroll-Loop Edition)

Complete client dossier, scraped Pixieset copy, and all **101 high-resolution images** (92.27 MB) for **Tim Chen (`tcflickz`)**, structured for building a scroll-loop animated portfolio website.

## Folder Structure

```
tcflickz-website-kit/
├── README.md                          # This file
├── spec/
│   ├── tcflickz_master_spec.md        # Complete bio, credentials, experience, films, awards, metrics & links
│   ├── scroll_loop_architecture.md    # Scroll-loop animation blueprint (Lenis + GSAP ScrollTrigger + infinite rails)
│   └── site_data.json                 # Import-ready JSON data for React / Next.js / Vite
├── scraped_site/
│   ├── raw_copy.md                    # Exact verbatim text scraped from tcflickzz.mypixieset.com
│   └── image_manifest.json            # Full catalog of all 101 images with dimensions & orientations
└── assets/
    ├── brand/                         # Profile / brand logo (1 file)
    ├── contact/                       # Contact page assets
    └── gallery/                       # High-resolution portfolio photography (96 portrait, 5 landscape)
```

## Quick Start
1. Drop this folder into your project workspace (or reference `spec/tcflickz_master_spec.md` as your master spec).
2. Import `spec/site_data.json` directly into your frontend components for all text, metrics, experience, film credits, and image paths.
3. Follow `spec/scroll_loop_architecture.md` to wire up the infinite scroll-loop rails and scroll-scrubbed sections using the `portrait` and `landscape` splits already tagged in `scraped_site/image_manifest.json`.
4. **Performance tip:** Before production deploy, batch-convert `assets/gallery/*.jpg` to WebP/AVIF (e.g., 1200px wide for gallery loop cards, 2000px for lightbox/hero) so the 92 MB raw folder streams smoothly at 60fps.
