import { activismCampaign } from './activism-campaign.js';
import { riversRinngosMou } from './rivers-rinngos-mou.js';
import { unObservancesPath } from './un-observances.js';

export const navigation = [
  {
    title: 'About',
    children: [
      { label: 'Our mandate', href: '/about' },
      { label: 'Leadership', href: '/team' },
      { label: 'Strategic plan', href: '/strategic-plan' },
      { label: 'Our impact', href: '/#impact' },
    ],
  },
  {
    title: 'Membership',
    children: [
      { label: 'Benefits and registration', href: '/membership' },
      { label: 'Register your organisation', href: '/membership#register' },
      { label: 'Self-regulation readiness assessment', href: '/self-regulation-readiness' },
      { label: 'Revalidation enquiries', href: '/contact#revalidation' },
    ],
  },
  {
    title: 'Programmes',
    children: [
      { label: 'All programmes', href: '/programmes' },
      { label: 'Community development plans', href: '/community-plans' },
      { label: 'Community planning & training needs survey', href: '/cdp-readiness-tna' },
      { label: 'Self-Regulation Champions training needs survey', href: '/regulatory-policies#champions-training-needs-survey' },
      { label: 'Sweep Academy', href: '/sweep-academy' },
      { label: 'Events and co-working', href: '/webinars' },
    ],
  },
  {
    title: 'Resources',
    children: [
      { label: 'Policy documents', href: '/regulatory-policies' },
      { label: 'Annual reports', href: '/resources#annual-reports' },
      { label: 'Resource library', href: '/resources' },
      { label: 'Training materials', href: '/training-materials' },
      { label: 'RINNGOS Clinic', href: '/clinic-ai' },
    ],
  },
  {
    title: 'News & Media',
    children: [
      { label: 'Latest updates', href: '/news' },
      { label: 'Press releases', href: '/news#press-releases' },
      { label: 'RINNGOS in the News', href: '/news#in-the-news' },
      { label: 'RIMPACT newsletter', href: '/news#rimpact' },
      { label: 'Weekly UN Observances', href: unObservancesPath },
      { label: '16 Days of Activism 2026', href: activismCampaign.href },
    ],
  },
  {
    title: 'Connect',
    children: [
      { label: 'Contact the Secretariat', href: '/contact' },
      { label: 'Social media', href: '/contact#social-media' },
      { label: 'Partner with us', href: '/partner-with-us' },
      { label: 'Volunteer with RINNGOS', href: '/volunteers' },
      { label: 'Feedback and grievances', href: '/feedback' },
    ],
  },
];

export const searchIndex = [
  ...navigation.flatMap((group) => group.children),
  { label: riversRinngosMou.title, href: riversRinngosMou.href },
];
