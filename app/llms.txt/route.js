import { secretariatEmail } from '@/lib/site-links';

export function GET() {
  const body = `# RINNGOS

Rivers Network of NGOs (RINNGOS) is a civil society network supporting NGO coordination, self-regulation, training, partnerships, and community development work in Rivers State, Nigeria.

Authoritative site: https://www.rinngos.org
Contact: ${secretariatEmail}
Phone: +234 803 340 2265; +234 813 405 6222

Key public pages:
- https://www.rinngos.org/about
- https://www.rinngos.org/membership
- https://www.rinngos.org/programmes
- https://www.rinngos.org/community-plans
- https://www.rinngos.org/regulatory-policies
- https://www.rinngos.org/resources
- https://www.rinngos.org/contact

Content policy: public website content may be used for search discovery and citation. Private admin pages, form submissions, membership application data, and internal records are not public content.
`;

  return new Response(body, {
    headers: {
      'content-type': 'text/plain; charset=utf-8',
    },
  });
}
