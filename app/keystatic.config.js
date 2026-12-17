import { config, collection, fields } from '@keystatic/core';

// Production: edits are committed to this GitHub repo ("owner/name").
// Set NEXT_PUBLIC_KEYSTATIC_REPO in your hosting dashboard (or edit the fallback below).
const GITHUB_REPO = process.env.NEXT_PUBLIC_KEYSTATIC_REPO || 'OWNER/REPO';

// Local development edits files on your disk. Production commits to GitHub.
// To create the Keystatic GitHub App once (see SETUP.md), run dev with KEYSTATIC_STORAGE=github.
const useGithub = process.env.NODE_ENV === 'production' || process.env.KEYSTATIC_STORAGE === 'github';

export default config({
  storage: useGithub ? { kind: 'github', repo: GITHUB_REPO } : { kind: 'local' },
  ui: { brand: { name: 'Boericke & Taxon Labs' } },
  collections: {
    posts: collection({
      label: 'Blog posts',
      slugField: 'title',
      path: 'content/posts/*',
      format: { data: 'json' },
      schema: {
        title: fields.slug({ name: { label: 'Title' } }),
        date: fields.date({ label: 'Publication date', validation: { isRequired: true } }),
        excerpt: fields.text({
          label: 'Short summary',
          multiline: true,
          validation: { isRequired: true },
        }),
        image: fields.image({
          label: 'Image',
          directory: 'public/blog',
          publicPath: '/blog/',
          validation: { isRequired: true },
        }),
        imageAlt: fields.text({ label: 'Image description', validation: { isRequired: true } }),
        body: fields.text({
          label: 'Article paragraphs',
          description: 'Separate paragraphs with a blank line.',
          multiline: true,
          validation: { isRequired: true },
        }),
      },
    }),
  },
});
