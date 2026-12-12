import { activismCampaign } from '@/lib/activism-campaign';
import { riversRinngosMou } from '@/lib/rivers-rinngos-mou';
import { unObservancesPath } from '@/lib/un-observances';

const siteUrl = 'https://www.rinngos.org';
const lastModified = new Date('2026-09-29');

const routes = [
  '',
  '/about',
  '/membership',
  '/self-regulation-readiness',
  '/programmes',
  '/community-plans',
  '/cdp-readiness-tna',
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
  const pages = routes.map((route) => ({
    url: `${siteUrl}${route}`,
    lastModified,
    changeFrequency: route === '' ? 'weekly' : 'monthly',
    priority: route === '' ? 1 : 0.7,
  }));

  return [
    ...pages,
    { url: `${siteUrl}${activismCampaign.href}` },
    { url: `${siteUrl}${riversRinngosMou.href}` },
    { url: `${siteUrl}${unObservancesPath}`, changeFrequency: 'weekly' },
  ];
}
