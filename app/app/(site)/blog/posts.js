import { createReader } from '@keystatic/core/reader';
import keystaticConfig from '../../../keystatic.config';

// Blog posts live in content/posts/*.json and are edited from /keystatic.
const reader = createReader(process.cwd(), keystaticConfig);

function toPost({ slug, entry }) {
  return {
    slug,
    title: entry.title,
    date: entry.date,
    excerpt: entry.excerpt,
    image: entry.image,
    imageAlt: entry.imageAlt,
    paragraphs: entry.body.split(/\n\s*\n/).map((p) => p.trim()).filter(Boolean),
  };
}

export async function getPosts() {
  const all = await reader.collections.posts.all();
  return all
    .map(toPost)
    .sort((a, b) => b.date.localeCompare(a.date) || a.title.localeCompare(b.title));
}

export async function getPostBySlug(slug) {
  const entry = await reader.collections.posts.read(slug);
  return entry ? toPost({ slug, entry }) : null;
}

export function formatPostDate(date) {
  return new Intl.DateTimeFormat('en-US', { dateStyle: 'long', timeZone: 'UTC' })
    .format(new Date(`${date}T00:00:00Z`));
}
