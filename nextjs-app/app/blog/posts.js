import posts from './posts.json';

export { posts };

export function getPostBySlug(slug) {
  return posts.find((post) => post.slug === slug);
}

export function formatPostDate(date) {
  return new Intl.DateTimeFormat('en-US', { dateStyle: 'long', timeZone: 'UTC' })
    .format(new Date(`${date}T00:00:00Z`));
}
