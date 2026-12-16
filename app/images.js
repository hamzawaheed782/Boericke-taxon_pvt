// Finds your images in public/templates at build time, so no code changes are needed.
import fs from 'node:fs';
import path from 'node:path';

const dir = path.join(process.cwd(), 'public', 'templates');
const isImage = /\.(png|jpe?g|webp|avif|svg)$/i;

let cachedFiles;

const files = () => {
  if (cachedFiles) return cachedFiles;
  cachedFiles = fs.existsSync(dir)
    ? fs.readdirSync(dir).filter((f) => isImage.test(f)).sort((a, b) => a.localeCompare(b, undefined, { numeric: true }))
    : [];
  return cachedFiles;
};

const url = (f) => `/templates/${encodeURIComponent(f)}`;

/** Image whose file name (without extension) equals `name`, or null. */
export function findImage(name) {
  const f = files().find((x) => path.parse(x).name.toLowerCase() === name);
  return f ? url(f) : null;
}

/** All cropped homepage banners first, then regular banner images. */
export const findBanners = () => {
  const cropped = files().filter((f) => /^cropped_banner-\d+/i.test(f)).map(url);
  const regular = files().filter((f) => /^banner-\d+/i.test(f) && !/^cropped_banner-/i.test(f)).map(url);
  return cropped.length ? cropped : regular;
};
