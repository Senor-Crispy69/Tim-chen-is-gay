import fs from 'node:fs/promises';
import path from 'node:path';
import os from 'node:os';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT_DIR = path.resolve(__dirname, '..');
const KIT_DIR = path.join(ROOT_DIR, 'tcflickz-website-kit');
const MANIFEST_SOURCE = path.join(KIT_DIR, 'scraped_site', 'image_manifest.json');
const MEDIA_ROOT = path.join(ROOT_DIR, 'public', 'media');
const RAIL_DIR = path.join(MEDIA_ROOT, 'rail');
const FULL_DIR = path.join(MEDIA_ROOT, 'full');
const BRAND_DIR = path.join(MEDIA_ROOT, 'brand');
const GENERATED_TS = path.join(ROOT_DIR, 'src', 'data', 'mediaManifest.generated.ts');

const FORCE = process.argv.includes('--force');

async function exists(filePath) {
  try {
    await fs.access(filePath);
    return true;
  } catch {
    return false;
  }
}

function toSlug(filename) {
  return filename
    .replace(/\.[^.]+$/, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

function formatFrameCode(index, section) {
  const num = String(index).padStart(3, '0');
  if (section === 'contact') return `CNT // ${num}`;
  if (section === 'brand') return `MRK // ${num}`;
  return `FRM // ${num}`;
}

async function processBrandLogo(entry) {
  const inputPath = path.join(KIT_DIR, entry.relative_path);
  const logoWebp = path.join(BRAND_DIR, 'tcflickz-logo.webp');
  const logoPng = path.join(BRAND_DIR, 'tcflickz-logo.png');
  const favicon32 = path.join(BRAND_DIR, 'favicon-32.png');
  const appleIcon = path.join(BRAND_DIR, 'apple-touch-icon.png');

  if (FORCE || !(await exists(logoWebp))) {
    await sharp(inputPath)
      .resize({ width: 470, withoutEnlargement: true })
      .webp({ quality: 92, alphaQuality: 100 })
      .toFile(logoWebp);
  }

  if (FORCE || !(await exists(logoPng))) {
    await sharp(inputPath)
      .resize({ width: 470, withoutEnlargement: true })
      .png({ compressionLevel: 9 })
      .toFile(logoPng);
  }

  if (FORCE || !(await exists(favicon32))) {
    const iconMark = await sharp(inputPath)
      .resize({ width: 22, height: 22, fit: 'inside' })
      .toBuffer();
    await sharp({
      create: {
        width: 32,
        height: 32,
        channels: 4,
        background: { r: 5, g: 5, b: 5, alpha: 1 },
      },
    })
      .composite([{ input: iconMark, gravity: 'center' }])
      .png({ compressionLevel: 9 })
      .toFile(favicon32);
  }

  if (FORCE || !(await exists(appleIcon))) {
    const appleMark = await sharp(inputPath)
      .resize({ width: 124, height: 124, fit: 'inside' })
      .toBuffer();
    await sharp({
      create: {
        width: 180,
        height: 180,
        channels: 4,
        background: { r: 5, g: 5, b: 5, alpha: 1 },
      },
    })
      .composite([{ input: appleMark, gravity: 'center' }])
      .png({ compressionLevel: 9 })
      .toFile(appleIcon);
  }

  const blurBuf = await sharp(inputPath)
    .resize({ width: 32, withoutEnlargement: true })
    .webp({ quality: 60, alphaQuality: 80 })
    .toBuffer();

  return {
    index: entry.index,
    slug: 'tcflickz-logo',
    frameCode: formatFrameCode(entry.index, entry.section),
    section: entry.section,
    orientation: entry.orientation,
    width: entry.width,
    height: entry.height,
    aspectRatio: Number((entry.width / entry.height).toFixed(4)),
    railSrc: '/media/brand/tcflickz-logo.webp',
    fullSrc: '/media/brand/tcflickz-logo.png',
    blurDataUrl: `data:image/webp;base64,${blurBuf.toString('base64')}`,
    isHighResLandscape: false,
  };
}

async function processPhoto(entry) {
  const inputPath = path.join(KIT_DIR, entry.relative_path);
  const slug = toSlug(entry.filename);
  const railPath = path.join(RAIL_DIR, `${slug}.webp`);
  const fullPath = path.join(FULL_DIR, `${slug}.webp`);

  if (FORCE || !(await exists(railPath))) {
    await sharp(inputPath)
      .rotate()
      .resize({ width: 640, withoutEnlargement: true })
      .webp({ quality: 78, effort: 4 })
      .toFile(railPath);
  }

  if (FORCE || !(await exists(fullPath))) {
    await sharp(inputPath)
      .rotate()
      .resize({ width: 1800, withoutEnlargement: true })
      .webp({ quality: 84, effort: 4 })
      .toFile(fullPath);
  }

  const blurBuf = await sharp(inputPath)
    .rotate()
    .resize({ width: 36, withoutEnlargement: true })
    .blur(5)
    .webp({ quality: 45 })
    .toBuffer();

  const meta = await sharp(fullPath).metadata();
  const width = meta.width ?? entry.width;
  const height = meta.height ?? entry.height;
  const orientation = width >= height ? 'landscape' : 'portrait';

  return {
    index: entry.index,
    slug,
    frameCode: formatFrameCode(entry.index, entry.section),
    section: entry.section,
    orientation,
    width,
    height,
    aspectRatio: Number((width / height).toFixed(4)),
    railSrc: `/media/rail/${slug}.webp`,
    fullSrc: `/media/full/${slug}.webp`,
    blurDataUrl: `data:image/webp;base64,${blurBuf.toString('base64')}`,
    isHighResLandscape: orientation === 'landscape' && entry.width >= 1800,
  };
}

async function runPool(items, concurrency, worker) {
  const results = new Array(items.length);
  let cursor = 0;

  async function next() {
    while (cursor < items.length) {
      const idx = cursor++;
      results[idx] = await worker(items[idx], idx);
    }
  }

  const workers = Array.from({ length: Math.min(concurrency, items.length) }, () => next());
  await Promise.all(workers);
  return results;
}

async function main() {
  await Promise.all([
    fs.mkdir(RAIL_DIR, { recursive: true }),
    fs.mkdir(FULL_DIR, { recursive: true }),
    fs.mkdir(BRAND_DIR, { recursive: true }),
    fs.mkdir(path.dirname(GENERATED_TS), { recursive: true }),
  ]);

  const rawManifest = JSON.parse(await fs.readFile(MANIFEST_SOURCE, 'utf8'));
  const images = rawManifest.images;

  const missing = [];
  for (const img of images) {
    const full = path.join(KIT_DIR, img.relative_path);
    if (!(await exists(full))) missing.push(img.relative_path);
  }
  if (missing.length > 0) {
    throw new Error(`Missing source assets in tcflickz-website-kit: ${missing.join(', ')}`);
  }

  const concurrency = Math.max(2, Math.min(8, os.cpus().length));
  const start = Date.now();

  const generated = await runPool(images, concurrency, async (entry) => {
    if (entry.section === 'brand') {
      return processBrandLogo(entry);
    }
    return processPhoto(entry);
  });

  generated.sort((a, b) => a.index - b.index);

  const fileContent = `// AUTO-GENERATED by scripts/optimize-assets.mjs — do not edit manually.
import type { MediaAsset } from '@/types/site';

export const GENERATED_MEDIA_MANIFEST: readonly MediaAsset[] = ${JSON.stringify(generated, null, 2)} as const;
`;

  await fs.writeFile(GENERATED_TS, fileContent, 'utf8');

  const elapsed = ((Date.now() - start) / 1000).toFixed(2);
  console.log(
    `[optimize-assets] Processed ${generated.length} assets (1 brand + ${generated.length - 1} photos) in ${elapsed}s.`
  );
}

main().catch((err) => {
  console.error('[optimize-assets] Failed:', err);
  process.exit(1);
});
