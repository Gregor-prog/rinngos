import Link from 'next/link';

export const metadata = { alternates: { canonical: '/accessibility' },
  title: 'Accessibility Statement | RINNGOS',
  description: 'RINNGOS commitment to digital accessibility for all users.'
};

export default function AccessibilityPage() {
  return (
    <main>
      <section className="page-hero">
        <div className="container">
          <div className="breadcrumbs">
            <Link href="/">Home</Link> / Accessibility
          </div>
          <h1>Accessibility Statement</h1>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="card">
            <h2>Digital Inclusion</h2>
            <p>
              RINNGOS strives to ensure that our digital tools, learning materials, and website content are accessible to all people, including persons with disabilities and users accessing the web via low-bandwidth connections across Rivers State.
            </p>
            <p>The website supports keyboard navigation, visible focus, a skip link, labelled forms, announced submission and chat updates, and reduced-motion preferences.</p>
            <p>If you encounter a barrier, <Link href="/contact">contact the Secretariat</Link> with the page address and a description of the problem. Accessibility testing is ongoing.</p>
          </div>
        </div>
      </section>
    </main>
  );
}
