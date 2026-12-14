import { config, collection, fields } from '@keystatic/core';

// Local development writes straight to the files in this project.
// In production (Vercel/Netlify etc.) every save is committed to your GitHub repo,
// which triggers a new deploy. NEXT_PUBLIC_KEYSTATIC_REPO is "owner/repo".
const isProd = process.env.NODE_ENV === 'production';

export default config({
  storage: isProd
    ? { kind: 'github', repo: process.env.NEXT_PUBLIC_KEYSTATIC_REPO }
    : { kind: 'local' },
  ui: { brand: { name: 'Boericke & Taxon Labs' } },
  collections: {
    posts: collection({
      label: 'Blog posts',
      slugField: 'title',
      path: 'nextjs-app/content/blog/*',
      format: 'json',
      schema: {
        title: fields.slug({ name: { label: 'Title' } }),
        date: fields.date({ label: 'Publication date', defaultValue: { kind: 'today' }, validation: { isRequired: true } }),
        excerpt: fields.text({ label: 'Short summary', multiline: true, validation: { isRequired: true } }),
        image: fields.image({
          label: 'Image',
          directory: 'nextjs-app/public/blog',
          publicPath: '/blog/',
          validation: { isRequired: true },
        }),
        imageAlt: fields.text({ label: 'Image description', validation: { isRequired: true } }),
        body: fields.text({
          label: 'Article',
          description: 'Separate paragraphs with a blank line.',
          multiline: true,
          validation: { isRequired: true },
        }),
      },
    }),
  },
});
