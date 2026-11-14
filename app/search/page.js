import Link from 'next/link';
import { searchIndex } from '@/lib/navigation';

export const metadata = { title: 'Search | RINNGOS', robots: { index: false, follow: true } };

export default async function SearchPage({ searchParams }) {
  const params = await searchParams;
  const query = typeof params.q === 'string' ? params.q.trim().slice(0, 200) : '';
  const results = query ? searchIndex.filter((item) => `${item.label} ${item.href}`.toLowerCase().includes(query.toLowerCase())) : [];
  return <main><section className="page-hero"><div className="container"><h1>Search RINNGOS</h1><p>Find programmes, membership, learning and support pages.</p></div></section><section className="section"><div className="container">
    <form action="/search" className="site-search-page" role="search"><label htmlFor="page-search">Search terms</label><input id="page-search" name="q" type="search" defaultValue={query} maxLength={200} /><button className="btn btn-green" type="submit">Search</button></form>
    {query ? <><h2>Results for “{query}”</h2>{results.length ? <ul className="search-results">{results.map((item) => <li key={item.href}><Link href={item.href}>{item.label} →</Link></li>)}</ul> : <p>No pages match this search. Try “membership”, “training” or “community”.</p>}<p><Link className="ref-text-link" href={`/resources?q=${encodeURIComponent(query)}`}>Search published resources for “{query}” →</Link></p></> : <p>Enter a topic to get started.</p>}
  </div></section></main>;
}
