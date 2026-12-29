import Link from 'next/link';
import { portHarcourtDeclaration } from '@/lib/step-down-publications';

export const metadata = { title: 'Policy & Regulatory References | RINNGOS', description: 'Official reference sources and NGO governance topics.', alternates: { canonical: '/regulatory-policies' } };

export default function RegulatoryPoliciesPage() {
  return <main><section className="page-hero"><div className="container"><div className="breadcrumbs"><Link href="/">Home</Link> / Policy & References</div><h1>Policy & Regulatory References</h1><p>Use official sources to confirm current requirements for your organisation and ask the Secretariat for a referral where needed.</p></div></section><section className="section"><div className="container grid-2">
    <article className="card" id="statutory"><span className="badge">Official sources</span><h2>Registration & Tax References</h2><p>Requirements depend on your organisation and activities. Check the current guidance issued by the relevant authority.</p><ul className="reference-list"><li><a href="https://www.cac.gov.ng/" target="_blank" rel="noopener noreferrer">Corporate Affairs Commission — official registry <span className="sr-only">(opens in a new tab)</span></a></li><li><a href="https://selfservice.nrs.gov.ng/" target="_blank" rel="noopener noreferrer">Nigeria Revenue Service — taxpayer services <span className="sr-only">(opens in a new tab)</span></a></li><li><a href="https://www.scuml.org/" target="_blank" rel="noopener noreferrer">SCUML — official guidance <span className="sr-only">(opens in a new tab)</span></a></li></ul><p className="meta">Reference links checked 14 November 2026. External services and requirements may change.</p></article>
    <article className="card" id="safeguarding"><span className="badge">Governance topics</span><h2>Ethics & Safeguarding</h2><p>Strong NGO systems include board oversight, conflict-of-interest procedures, transparent accounting, safeguarding and responsible partnerships.</p><p>Approved RINNGOS policy documents will be published in the resource library. For sensitive concerns, ask the Secretariat for the appropriate reporting channel before sharing case details.</p><Link href="/resources">View published policies →</Link><p><Link href="/contact">Request guidance or a referral →</Link></p></article>
    <article className="card" id="self-regulation"><span className="badge">Self-Regulation</span><h2>CBO Self-Regulation Readiness Assessment</h2><p>Are you a new, proposed or existing member? Complete our Self-Regulation Readiness Assessment to share your organisation’s governance status and support needs.</p><Link href="/self-regulation-readiness" className="btn btn-green">Open Readiness Assessment →</Link></article>
    <article className="card" id="champions-training-needs-survey">
      <h2>Training Needs Assessment (TNA) Survey for CSO Self-Regulation Champions</h2>
      <p>Tell RINNGOS what training and support your community-based organisation needs to promote CSO self-regulation in your LGA.</p>
      <a href="https://forms.gle/pULMJYcWupvH1g4CA" className="btn btn-green">Open Champions survey (Google Forms) →</a>
    </article>
    <article className="card" id="port-harcourt-declaration-2026">
      <h2>{portHarcourtDeclaration.title}</h2>
      <p>Communiqué from the CSO Self-Regulation Step-Down Training. {portHarcourtDeclaration.status}</p>
      <a href={portHarcourtDeclaration.href} className="btn btn-light">{portHarcourtDeclaration.linkLabel}</a>
    </article>
  </div></section></main>;
}
