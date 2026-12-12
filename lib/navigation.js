import { activismCampaign } from './activism-campaign.js';
import { unObservancesPath } from './un-observances.js';

export const navigation = [
  { title: 'About', children: [{ label: 'Our mandate', href: '/about' }, { label: 'Leadership structure', href: '/team' }, { label: 'Strategic roadmap', href: '/strategic-plan' }] },
  { title: 'Membership', children: [{ label: 'Benefits and registration', href: '/membership' }, { label: 'Register your organisation', href: '/membership#register' }, { label: 'Self-Regulation Readiness', href: '/self-regulation-readiness' }, { label: 'Revalidation enquiries', href: '/contact' }] },
  { title: 'Programmes', children: [{ label: 'All ten programmes', href: '/programmes' }, { label: 'Community planning — 23 LGAs', href: '/community-plans' }, { label: 'CDP Readiness & 2027 TNA', href: '/cdp-readiness-tna' }, { label: 'Policy and ethics hub', href: '/regulatory-policies' }] },
  { title: 'Learn & Support', children: [{ label: 'Resource library', href: '/resources' }, { label: 'Training materials', href: '/training-materials' }, { label: 'Sweep Academy', href: '/sweep-academy' }, { label: 'Clinic guidance', href: '/clinic-ai' }, { label: 'Events and co-working', href: '/webinars' }] },
  { title: 'News & Impact', children: [{ label: 'Rimpact updates', href: '/news' }, { label: 'Weekly UN Observances', href: unObservancesPath }, { label: '16 Days of Activism 2026', href: activismCampaign.href }, { label: 'Our impact approach', href: '/#impact' }] },
  { title: 'Connect', children: [{ label: 'Volunteer with RINNGOS', href: '/volunteers' }, { label: 'Partner with us', href: '/partner-with-us' }, { label: 'Contact the Secretariat', href: '/contact' }, { label: 'Feedback and grievances', href: '/feedback' }] },
];

export const searchIndex = navigation.flatMap((group) => group.children).filter((item, index, items) => items.findIndex((other) => other.href === item.href) === index);
