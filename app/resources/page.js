import Link from 'next/link';
import { Suspense } from 'react';
import ResourceList from '@/components/ResourceList';

export const metadata = {
  title: 'Resource Library & Publications | RINNGOS',
  description: 'Official RINNGOS publications, policy briefs, training toolkits, templates and research resources for NGOs in Rivers State.',
  alternates: {
    canonical: '/resources',
  },
};

export default function ResourcesPage() {
  return (
    <main>
      <section className="page-hero">
        <div className="container">
          <div className="breadcrumbs">
            <Link href="/">Home</Link> / Resource Library
          </div>
          <span className="eyebrow" style={{ color: '#168a44' }}>
            Knowledge Hub
          </span>
          <h1>Resource Library & Publication Center</h1>
          <p>
            Access official publications, policy briefs, training toolkits, templates and research documents produced by RINNGOS and partner organisations.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <Suspense fallback={<div>Loading resources...</div>}>
            <ResourceList />
          </Suspense>
        </div>
      </section>
    </main>
  );
}
