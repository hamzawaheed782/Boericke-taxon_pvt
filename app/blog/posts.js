import fs from 'node:fs';
import path from 'node:path';

// Posts are the JSON files in content/blog/, written by the Keystatic editor at /keystatic.
const postsDir = path.join(process.cwd(), 'content', 'blog');

export function getPosts() {
  if (!fs.existsSync(postsDir)) return [];
  return fs.readdirSync(postsDir)
    .filter((file) => file.endsWith('.json'))
    .map((file) => {
      const source = fs.readFileSync(path.join(postsDir, file), 'utf8').replace(/^\uFEFF/, '');
      const data = JSON.parse(source);
      return {
        slug: file.slice(0, -'.json'.length),
        title: data.title,
        date: data.date,
        excerpt: data.excerpt,
        image: data.image,
        imageAlt: data.imageAlt,
        paragraphs: String(data.body || '').split(/\n\s*\n/).map((p) => p.trim()).filter(Boolean),
      };
    })
    .sort((a, b) => b.date.localeCompare(a.date) || b.slug.localeCompare(a.slug));
}

export function getPostBySlug(slug) {
  return getPosts().find((post) => post.slug === slug);
}
