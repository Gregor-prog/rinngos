const siteUrl = 'https://www.rinngos.org';
const lastModified = new Date('2026-09-29');

const routes = [
  '',
  '/about',
  '/membership',
  '/programmes',
  '/community-plans',
  '/regulatory-policies',
  '/training-materials',
  '/resources',
  '/webinars',
  '/sweep-academy',
  '/clinic-ai',
  '/partner-with-us',
  '/volunteers',
  '/team',
  '/news',
  '/strategic-plan',
  '/feedback',
  '/contact',
  '/privacy',
  '/terms',
  '/accessibility',
];

export default function sitemap() {
  return routes.map((route) => ({
    url: `${siteUrl}${route}`,
    lastModified,
    changeFrequency: route === '' ? 'weekly' : 'monthly',
    priority: route === '' ? 1 : 0.7,
  }));
}
