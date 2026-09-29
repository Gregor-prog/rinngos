export default function robots() {
  return {
    rules: [
      {
        userAgent: ['Googlebot', 'bingbot', 'OAI-SearchBot', 'PerplexityBot'],
        allow: '/',
        disallow: ['/thank-you', '/admin', '/api/admin'],
      },
      {
        userAgent: '*',
        allow: '/',
        disallow: ['/thank-you', '/admin', '/api/admin'],
      },
    ],
    sitemap: 'https://www.rinngos.org/sitemap.xml',
    host: 'https://www.rinngos.org',
  };
}
