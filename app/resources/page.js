import Link from 'next/link';
import { publicCollection } from '@/lib/api-server';

export const dynamic = 'force-dynamic';
export const metadata = { alternates: { canonical: '/resources' }, title: 'Resource Library | RINNGOS', description: 'Published RINNGOS documents, toolkits and learning materials.' };

function downloadUrl(value) {
  try { const url = new URL(value); return url.protocol === 'https:' ? url.href : null; } catch { return null; }
}

export default async function ResourcesPage({ searchParams }) {
  const params = await searchParams;
  const query = typeof params.q === 'string' ? params.q.trim().slice(0, 200) : '';
  const { items, unavailable } = await publicCollection('resources?q=' + encodeURIComponent(query));
  return <main><section className="page-hero"><div className="container"><div className="breadcrumbs"><Link href="/">Home</Link> / Resource Library</div><h1>Resource Library</h1><p>Browse published guides, policy briefs, templates and learning materials.</p></div></section><section className="section"><div className="container">
    <form action="/resources" className="site-search-page" role="search"><label htmlFor="resource-search">Find a resource</label><input id="resource-search" type="search" name="q" defaultValue={query} maxLength={200} placeholder="Search a topic or title…" /><button type="submit" className="btn btn-green">Search Resources</button></form>
    {unavailable ? <p className="notice">The library is temporarily unavailable. Please try again later or <Link href="/contact">request a document from the Secretariat</Link>.</p> : items.length ? <div className="resource-grid">{items.map((item) => { const url = downloadUrl(item.fileUrl); return <article key={item.id} className="card resource"><span className="badge">{item.category}</span><h2>{item.title}</h2><p>{item.description}</p><p>Updated: <time dateTime={item.updatedAt}>{new Intl.DateTimeFormat('en-NG', { timeZone: 'Africa/Lagos', dateStyle: 'medium' }).format(new Date(item.updatedAt))}</time></p>{url ? <a href={url} className="btn btn-light" target="_blank" rel="noopener noreferrer">Open Document <span className="sr-only">(opens in a new tab)</span> →</a> : <><p>Document file awaiting publication.</p><Link href="/contact">Request this resource →</Link></>}</article>; })}</div> : <p className="notice">{query ? 'No published resources match your search. Try another topic.' : 'Approved documents will appear here as they are published.'} <Link href="/contact">Request a resource</Link>.</p>}
  </div></section></main>;
}
