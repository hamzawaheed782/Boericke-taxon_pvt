import { getSiteUrl } from './siteUrl';

export default function robots() {
  const baseUrl = getSiteUrl();

  return {
    rules: { userAgent: '*', disallow: ['/admin', '/keystatic', '/api/'] },
    sitemap: `${baseUrl}/sitemap.xml`,
  };
}
