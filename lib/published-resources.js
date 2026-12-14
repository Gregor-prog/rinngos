import { portHarcourtDeclaration, rimpactSpecialEdition } from './step-down-publications.js';

// Publications approved for release and served directly by the website.
export const publishedResources = [
  {
    id: 'site-rimpact-december-2026',
    title: rimpactSpecialEdition.title,
    category: 'Newsletter',
    description: 'Special edition covering the CSO Self-Regulation Step-Down Training in Port Harcourt.',
    href: rimpactSpecialEdition.href,
  },
  {
    id: 'site-port-harcourt-declaration-2026',
    title: portHarcourtDeclaration.title,
    category: 'Workshop communiqué',
    description: portHarcourtDeclaration.status,
    href: portHarcourtDeclaration.href,
  },
];
