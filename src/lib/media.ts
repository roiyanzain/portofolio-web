import type { ImageMetadata } from 'astro';

/**
 * Taruh screenshot asli di `src/assets/work/<slug>/01.avif` (atau .webp/.png/.jpg)
 * dan otomatis terpakai menggantikan placeholder. Urutan mengikuti nama file.
 */
const workFiles = import.meta.glob<{ default: ImageMetadata }>(
  '/src/assets/work/**/*.{png,jpg,jpeg,webp,avif}',
  { eager: true }
);

/** Foto diri: `src/assets/portrait.jpg` */
const portraitFiles = import.meta.glob<{ default: ImageMetadata }>(
  '/src/assets/portrait.{png,jpg,jpeg,webp,avif}',
  { eager: true }
);

export function workImages(slug: string): ImageMetadata[] {
  return Object.keys(workFiles)
    .filter((path) => path.includes(`/work/${slug}/`))
    .sort()
    .map((path) => workFiles[path].default);
}

export function portraitImage(): ImageMetadata | undefined {
  const first = Object.keys(portraitFiles).sort()[0];
  return first ? portraitFiles[first].default : undefined;
}
