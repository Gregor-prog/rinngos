import Link from 'next/link';

export const metadata = { alternates: { canonical: '/news' },
  title: 'News & Rimpact | RINNGOS',
  description: 'Rimpact newsletter edition, civil-society updates, leadership news and sector developments in Rivers State.'
};

export default function NewsPage() {
  return (
    <main>
      <section className="page-hero">
        <div className="container">
          <div className="breadcrumbs">
            <Link href="/">Home</Link> / News & Rimpact
          </div>
          <span className="eyebrow" style={{ color: '#168a44' }}>
            Media & Updates
          </span>
          <h1>Rimpact — News & Sector Dialogue</h1>
          <p>
            Stories, official releases, policy updates and highlights from the Rivers Network of NGOs.
          </p>
        </div>
      </section>

      <section id="rimpact" className="section">
        <div className="container">
          <p className="notice">These publication topics are awaiting verified articles, issue dates and approved files. Published materials will be available in the <Link href="/resources">resource library</Link>.</p>
          <div className="grid-2">
            <article className="card news-card">
              <div className="news-thumb">Rimpact Conference</div>
              <div>
                <span className="badge">Planned publication</span>
                <h3 style={{ margin: '8px 0', color: '#083b75' }}>
                  RINNGOS 90-Day Implementation Agenda & Self-Regulation Drive
                </h3>
                <p>
                  A planned publication covering NGO harmonisation, capacity building and a coordinated policy advocacy roadmap.
                </p>
              </div>
            </article>

            <article className="card news-card">
              <div className="news-thumb">Community Plans</div>
              <div>
                <span className="badge">Planned publication</span>
                <h3 style={{ margin: '8px 0', color: '#083b75' }}>
                  Participatory Community Development Planning
                </h3>
                <p>
                  A planned learning brief on grassroots priority setting, community project design and local government partnerships.
                </p>
              </div>
            </article>
          </div>
        </div>
      </section>
    </main>
  );
}
