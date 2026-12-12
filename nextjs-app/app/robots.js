export default function robots() {
  return {
    rules: { userAgent: '*', disallow: ['/admin', '/keystatic', '/api/'] },
  };
}
