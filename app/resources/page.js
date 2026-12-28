import Link from 'next/link';
import { publicCollection } from '@/lib/api-server';
import { publishedResources } from '@/lib/published-resources';
import { secretariatEmail } from '@/lib/site-links';

export const dynamic = 'force-dynamic';
export const metadata = { alternates: { canonical: '/resources' }, title: 'Resource Library | RINNGOS', description: 'Published RINNGOS documents, toolkits and learning materials.' };

function downloadUrl(value) {
  try { const url = new URL(value); return url.protocol === 'https:' ? url.href : null; } catch { return null; }
}

function isAnnualReport(item) {
  return /^annual reports?$/i.test(item.category?.trim()) || /\bannual report\b/i.test(item.title);
}

function ResourceCard({ item, heading: Heading = 'h2' }) {
  return (
    <article className="card resource">
      <span className="badge">{item.category}</span>
      <Heading>{item.title}</Heading>
      <p>{item.description}</p>
      {item.updatedAt && <p>Updated: <time dateTime={item.updatedAt}>{new Intl.DateTimeFormat('en-NG', { timeZone: 'Africa/Lagos', dateStyle: 'medium' }).format(new Date(item.updatedAt))}</time></p>}
      {item.href ? (
        <a href={item.href} className="btn btn-light" target="_blank" rel="noopener noreferrer">
          Open Document <span className="sr-only">{item.title} (opens in a new tab)</span> →
        </a>
      ) : (
        <><p>Document file awaiting publication.</p><Link href="/contact">Request this resource →</Link></>
      )}
    </article>
  );
}

export default async function ResourcesPage({ searchParams }) {
  const params = await searchParams;
  const query = typeof params.q === 'string' ? params.q.trim().slice(0, 200) : '';
  const { items, unavailable } = await publicCollection('resources?q=' + encodeURIComponent(query));
  const searchTerm = query.toLowerCase();
  const bundled = publishedResources.filter(({ title, category, description }) =>
    [title, category, description].some((field) => field.toLowerCase().includes(searchTerm))
  );
  const bundledUrls = new Set(bundled.map(({ href }) => new URL(href, 'https://www.rinngos.org').href));
  const remote = items
    .map((item) => ({ ...item, href: downloadUrl(item.fileUrl) }))
    .filter(({ href }) => !bundledUrls.has(href));
  const publications = [...remote, ...bundled];
  const annualReports = publications.filter(isAnnualReport);
  const resources = query ? publications : publications.filter((item) => !isAnnualReport(item));
  return <main><section className="page-hero"><div className="container"><div className="breadcrumbs"><Link href="/">Home</Link> / Resource Library</div><h1>Resource Library</h1><p>Browse published guides, policy briefs, templates and learning materials.</p></div></section><section className="section"><div className="container">
    <form action="/resources" className="site-search-page" role="search"><label htmlFor="resource-search">Find a resource</label><input id="resource-search" type="search" name="q" defaultValue={query} maxLength={200} placeholder="Search a topic or title…" /><button type="submit" className="btn btn-green">Search Resources</button></form>
    {unavailable && <p className="notice">Search is limited to documents hosted on this website. <Link href="/contact">Request other documents from the Secretariat</Link>.</p>}
    {resources.length ? <div className="resource-grid">{resources.map((item) => <ResourceCard key={item.id} item={item} />)}</div> : <p className="notice">{query ? 'No available resources match your search.' : 'Approved documents will appear here as they are published.'} <Link href="/contact">Request a resource</Link>.</p>}
  </div></section>
  {!query && <section className="section alt" aria-labelledby="annual-reports">
    <div className="container">
      <h2 id="annual-reports">Annual reports</h2>
      {annualReports.length > 0 ? (
        <div className="resource-grid">{annualReports.map((item) => <ResourceCard key={item.id} item={item} heading="h3" />)}</div>
      ) : (
        <p>No annual report downloads are currently listed here. <a href={`mailto:${secretariatEmail}?subject=RINNGOS%20annual%20report%20request`}>Email the Secretariat to request an annual report</a>.</p>
      )}
    </div>
  </section>}
  </main>;
}
